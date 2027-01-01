'use server'

import { revalidatePath } from 'next/cache'
import { createClient, createAdminClient } from '@/lib/supabase/server'
import {
  cancelBookingSchema,
  createBookingSchema,
  cancelBookingByTokenSchema,
  formatValidationError,
} from '@/lib/validations'

export async function cancelBooking(bookingId: string, reason?: string) {
  const parsed = cancelBookingSchema.safeParse({
    booking_id: bookingId,
    reason,
  })
  if (!parsed.success) return { error: formatValidationError(parsed.error) }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: '認証が必要です' }

  const { error } = await supabase
    .from('bookings')
    .update({
      status: 'cancelled',
      cancel_reason: parsed.data.reason ?? null,
    })
    .eq('id', parsed.data.booking_id)
    .eq('host_user_id', user.id)

  if (error) return { error: error.message }

  revalidatePath('/dashboard/bookings')
  return { success: true }
}

export async function createBooking(data: {
  event_type_id: string
  host_user_id: string
  invitee_name: string
  invitee_email: string
  invitee_timezone: string
  start_at: string
  end_at: string
  answers?: Array<{ question_id: string; value: string }>
}) {
  const parsed = createBookingSchema.safeParse(data)
  if (!parsed.success) return { error: formatValidationError(parsed.error) }

  // Use admin client for public booking creation (invitee has no auth)
  const supabase = await createAdminClient()

  const { answers, ...bookingData } = parsed.data

  // Take the host and length from the event type, not from the browser
  const { data: eventType } = await supabase
    .from('event_types')
    .select('user_id, duration_minutes')
    .eq('id', bookingData.event_type_id)
    .eq('is_active', true)
    .single()
  if (!eventType) return { error: '予約メニューが見つかりません' }

  const startAt = new Date(bookingData.start_at)
  if (startAt <= new Date()) return { error: '過去の日時は予約できません' }

  const { data: booking, error } = await supabase
    .from('bookings')
    .insert({
      ...bookingData,
      host_user_id: eventType.user_id,
      end_at: new Date(startAt.getTime() + eventType.duration_minutes * 60_000).toISOString(),
    })
    .select()
    .single()

  // 23P01: the database rejects overlapping bookings for the same host
  if (error?.code === '23P01') return { error: 'この時間は予約が入りました。別の時間を選んでください' }
  if (error) return { error: error.message }

  // Insert answers if provided
  if (answers && answers.length > 0) {
    await supabase.from('booking_answers').insert(
      answers.map((a) => ({
        booking_id: booking.id,
        question_id: a.question_id,
        value: a.value,
      }))
    )
  }

  return { booking }
}

export async function cancelBookingByToken(cancelToken: string, reason?: string) {
  const parsed = cancelBookingByTokenSchema.safeParse({
    cancel_token: cancelToken,
    reason,
  })
  if (!parsed.success) return { error: formatValidationError(parsed.error) }

  const supabase = await createAdminClient()

  const { data: booking, error: findError } = await supabase
    .from('bookings')
    .select('id, status')
    .eq('cancel_token', parsed.data.cancel_token)
    .single()

  if (findError || !booking) return { error: '予約が見つかりません' }
  if (booking.status === 'cancelled') return { error: 'すでにキャンセルされています' }

  const { error } = await supabase
    .from('bookings')
    .update({
      status: 'cancelled',
      cancel_reason: parsed.data.reason ?? 'invitee_cancelled',
    })
    .eq('id', booking.id)

  if (error) return { error: error.message }

  return { success: true }
}

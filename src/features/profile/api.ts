import { supabase } from '@/lib/supabase'
import type { ProfileValues } from './schemas'
import { AVATAR_EXTENSIONS, buildAvatarPath } from './avatar'

const bucket = () => supabase.storage.from('avatars')

export function getAvatarUrl(path: string | null) {
  return path ? bucket().getPublicUrl(path).data.publicUrl : null
}

export async function updateProfile({ userId, values }: { userId: string; values: ProfileValues }) {
  const { error } = await supabase
    .from('profiles')
    .update({ full_name: values.fullName, phone: values.phone || null })
    .eq('id', userId)
    .select('id')
    .single()
  if (error) throw error
}

async function setAvatarPath(userId: string, path: string | null) {
  const { error } = await supabase
    .from('profiles')
    .update({ avatar_url: path })
    .eq('id', userId)
    .select('id')
    .single()
  if (error) throw error
}

export async function replaceAvatar(input: {
  userId: string
  file: File
  previousPath: string | null
}) {
  const extension = AVATAR_EXTENSIONS.get(input.file.type)
  if (!extension) throw new Error('Unsupported image type')
  const path = buildAvatarPath(input.userId, extension, crypto.randomUUID())
  const { error } = await bucket().upload(path, input.file, {
    contentType: input.file.type,
    cacheControl: '31536000',
  })
  if (error) throw error
  try {
    await setAvatarPath(input.userId, path)
  } catch (updateError) {
    await bucket().remove([path])
    throw updateError
  }
  if (input.previousPath) await bucket().remove([input.previousPath])
}

export async function removeAvatar({ userId, path }: { userId: string; path: string }) {
  await setAvatarPath(userId, null)
  await bucket().remove([path])
}

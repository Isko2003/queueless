import { z as zod } from 'zod'

zod.config({ jitless: true })

export { zod as z }
export type { ZodType } from 'zod'

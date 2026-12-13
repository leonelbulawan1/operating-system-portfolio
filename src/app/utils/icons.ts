import { addCollection } from '@iconify/react'
import bundle from './icon-bundle.json'

bundle.forEach((c) => addCollection(c as unknown as Parameters<typeof addCollection>[0]))

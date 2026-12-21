import { verify, type Options } from './verify'
import type { Level } from '../core'

self.onmessage = ({ data }: MessageEvent<{ level: Level; options: Options }>) => {
  const report = verify(data.level, {
    ...data.options,
    onProgress: nodes => self.postMessage({ nodes }),
  })
  self.postMessage({ report })
}

# skylily-spinner

Progress indicators.

```bash
sky-spinner "Building..." --time 3000
```

```ts
import { Spinner } from 'skylily-spinner';
const s = new Spinner('Loading').start();
await doWork();
s.stop();
```

MIT © Skylily 🌸

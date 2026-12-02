// The kestrel theme. `astryx experimental theme editor` wrote this file once and never changes it again.
// The checked settings live in kestrel.settings.json and the generated kestrel.settings.ts;
// change them with `astryx experimental theme editor set kestrel ...`. Add your own changes below: they win over the settings.
import {defineTheme} from '@astryxdesign/core/theme';
import {kestrelSettings} from './kestrel.settings';

export const kestrelTheme = defineTheme({
  extends: kestrelSettings,
  name: 'kestrel',
});

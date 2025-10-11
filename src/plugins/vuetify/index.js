import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as labs from 'vuetify/labs/components'
import { myCustomLightTheme, myCustomDarkTheme } from '../../theme'


// const myCustomLightTheme = {
//   dark: false,
//   colors: {
//     background: '#FAFAFA',
//     primary: '#2386F0',
//     secondary: '#539FF0',
//     tertiary: '#69A3E2',
//     // #E3EBF9  44%    #272A30 44%
//     // 
//     'bg-main': '#FAFAFA',
//     'card-gray': '#F5F5F5',
//     'green-100': '#E4FFE0',
//     'green-500': '#6BBC61',
//     'red-100': '#FFEEEF',
//     'red-500': '#F25661',
//     'yellow-100': '#FFF3DB',
//     'yellow-500': '#F5A623',
//     'text-body': '#797978',
//     'disable': '#E8EBED'

//   }
// }

// seperated new file
const vuetify = createVuetify({
  rtl: {
    customLocale: false,
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: myCustomLightTheme,
      dark: myCustomDarkTheme,
    },
  },
  components: {
    ...components,
    ...labs,
  },

})


export default vuetify
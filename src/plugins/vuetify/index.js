import '@mdi/font/css/materialdesignicons.css' 
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as labs from 'vuetify/labs/components'


const myCustomLightTheme = {
  dark: false,
  colors: {
     background: '#FFFFFF',
    primary: '#593b9d',
    secondary: '#ff9aa3',
    tertiary: '#ac64e7',
    'primary-25': '#ae8cf3',
    'primary-50': '#cdbfe8',

  }
}

// seperated new file
const vuetify = createVuetify({
  rtl: {
    customLocale: false,
  },
  theme: {
    defaultTheme: 'myCustomLightTheme',
    themes: {
      myCustomLightTheme,
    }
  },
  components:{
    ...components,
    ...labs,
  },

})


export default vuetify
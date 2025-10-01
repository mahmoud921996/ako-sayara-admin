import app from '@/myApp'
import { Field, ErrorMessage, Form } from "vee-validate";
import InputText from "@/components/Shared/Input/Text/index.vue"
import InputPassword from "@/components/Shared/Input/password/index.vue"

app.component("Field", Field)
app.component("Form", Form)
app.component("ErrorMessage", ErrorMessage)
app.component("InputText",InputText);
app.component("InputPassword",InputPassword);
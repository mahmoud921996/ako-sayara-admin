import app from '@/myApp'
import { Field, ErrorMessage, Form } from "vee-validate";
import InputText from "@/components/Shared/Inputs/Text.vue"
import InputPassword from "@/components/Shared/Input/password/index.vue"
import GlassContainer from "@/components/Shared/GlassContainer.vue";
import BaseButton from "@/components/Shared/Button.vue";
app.component("Field", Field)
app.component("Form", Form)
app.component("ErrorMessage", ErrorMessage)
app.component("InputText",InputText);
app.component("InputPassword",InputPassword);
app.component("GlassContainer",GlassContainer);
app.component("BaseButton",BaseButton);
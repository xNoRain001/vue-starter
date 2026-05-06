<template>
  <UForm
    :schema="schema"
    :state="state"
    class="flex w-full flex-col gap-4 sm:gap-6 lg:max-w-96"
    @submit="onSubmit"
  >
    <h2 ref="titleRef" class="text-highlighted text-center text-xl font-bold">
      {{ isQRCodeMode ? '扫码登录' : '手机号登录' }}
    </h2>
    <UFormField label="" name="phoneNumber">
      <UInput
        class="w-full"
        v-model="state.phoneNumber"
        placeholder="输入手机号"
      />
    </UFormField>
    <UFormField label="" name="otp">
      <UInput class="w-full" v-model="state.otp" placeholder="输入验证码">
        <template #trailing>
          <UButton
            loading-auto
            size="xs"
            @click="onGetOTP"
            :label="isCountdownShow ? `${countdown} 秒` : '获取验证码'"
          />
        </template>
      </UInput>
    </UFormField>
    <UButton loading-auto type="submit" class="justify-center">{{
      isQRCodeMode ? '注册' : '登录 / 注册'
    }}</UButton>
    <div class="text-center text-sm">
      登录或注册即代表同意<a class="text-secondary">《用户协议》</a
      ><a class="text-secondary">《隐私政策》</a>
    </div>
    <USeparator class="lg:hidden" color="primary" label="或者" />
    <div class="flex justify-center gap-4 sm:gap-6 lg:hidden">
      <UButton color="primary" class="rounded-full" icon="lucide:github" />
      <UButton color="primary" class="rounded-full" icon="lucide:facebook" />
      <UButton color="primary" class="rounded-full" icon="lucide:twitter" />
      <UButton color="primary" class="rounded-full" icon="lucide:linkedin" />
    </div>
  </UForm>
</template>

<script lang="ts" setup>
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'
import {
  computed,
  nextTick,
  onMounted,
  reactive,
  ref,
  useTemplateRef,
  watch
} from 'vue'
import { createLayout } from 'animejs'
import { animate, stagger, splitText } from 'animejs'
import { delay } from '@/utils'
import QRCodeStyling from 'qr-code-styling'
import { createReusableTemplate } from '@vueuse/core'

let layout = null
const qrCodeRef = useTemplateRef('qrCodeRef')
const titleRef = useTemplateRef('titleRef')
const [DefineTemplate, ReuseTemplate] = createReusableTemplate()
const schema = z.object({
  phoneNumber: z
    .string()
    .regex(/^1[3-9]\d{9}$/, { message: '请输入有效的中国大陆手机号码' }),
  otp: z.string().min(6, '验证码格式不正确')
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({
  phoneNumber: '',
  otp: ''
})

let timer = null
const toast = useToast()
const mode = ref<'register' | 'login'>('login')
const isQRCodeMode = computed(() => mode.value === 'register')
const isCountdownShow = ref(false)
const countdown = ref(10)

const onGetOTP = async () => {
  await delay(1000)
  isCountdownShow.value = true
  timer = setInterval(() => {
    countdown.value--

    if (countdown.value === 0) {
      isCountdownShow.value = false
      countdown.value = 60
      clearInterval(timer)
    }
  }, 1000)
}

const onSubmit = async (event: FormSubmitEvent<Schema>) => {
  await delay(1000)

  toast.add({
    title: 'Success',
    description: 'The form has been submitted.',
    color: 'success'
  })
  console.log(event.data)
  localStorage.setItem('token', 'xx')
  location.href = '/'
}

const onSwap = () => {
  if (!layout) {
    layout = createLayout('.container')
  }

  layout.update(({ root }) => {
    const [a, b] = [...root.querySelectorAll('.item')]
    root.appendChild(b)
    root.appendChild(a)
  })
}

const onRegister = async () => {
  mode.value = mode.value === 'register' ? 'login' : 'register'
  onSwap()
  await nextTick()
  bounce()
}

const bounce = () => {
  console.log('XXX')
  const { chars } = splitText('h2', { words: false, chars: true })

  animate(chars, {
    // Property keyframes
    y: [
      { to: '-2.75rem', ease: 'outExpo', duration: 600 },
      { to: 0, ease: 'outBounce', duration: 800, delay: 100 }
    ],
    // Property specific parameters
    rotate: {
      from: '-1turn',
      delay: 0
    },
    delay: stagger(50),
    ease: 'inOutCirc',
    loop: false
  })
}

onMounted(() => {
  bounce()
})

watch(isQRCodeMode, async v => {
  if (v) {
    await nextTick()
    new QRCodeStyling({
      width: 144,
      height: 144,
      data: 'XXXX'
    }).append(qrCodeRef.value)
  }
})
</script>

<style>
/* Hide the password reveal button in Edge */
::-ms-reveal {
  display: none;
}
</style>

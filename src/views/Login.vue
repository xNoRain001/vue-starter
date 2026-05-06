<template>
  <div class="flex h-screen items-center justify-center p-4 sm:p-6 lg:p-32">
    <div class="bg-muted w-full max-w-96 rounded-xl p-4 sm:p-6 lg:hidden">
      <UForm
        :schema="schema"
        :state="state"
        class="flex w-full flex-col gap-4 sm:gap-6 lg:max-w-96"
        @submit="onSubmit"
      >
        <h2
          ref="titleRef"
          class="text-highlighted text-center text-xl font-bold"
        >
          手机号登录4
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
        <UButton loading-auto type="submit" class="justify-center">
          登录 / 注册
        </UButton>
        <div class="text-center text-sm">
          登录或注册即代表同意<a class="text-secondary">《用户协议》</a
          ><a class="text-secondary">《隐私政策》</a>
        </div>
      </UForm>
    </div>
    <div class="container hidden h-full items-center justify-center lg:flex">
      <div
        :class="isWxLoginMode ? 'rounded-r-xl' : 'rounded-l-xl'"
        class="item bg-muted relative flex h-full w-1/2 items-center justify-center p-6"
      >
        <!-- 不对 icon 使用表达式，因为切换时会出现颜色闪烁的 bug -->
        <UTooltip v-if="isWxLoginMode" text="手机号登陆">
          <UButton
            icon="lucide:smartphone"
            class="absolute top-6 right-6"
            @click="onSwap"
          />
        </UTooltip>
        <UTooltip v-else text="扫码登录">
          <UButton
            icon="lucide:qr-code"
            class="absolute top-6 right-6"
            @click="onSwap"
          />
        </UTooltip>
        <div
          v-if="isWxLoginMode"
          class="flex flex-col items-center justify-center gap-6"
        >
          <h2 ref="titleRef3" class="text-highlighted text-xl font-bold">
            扫码登录
          </h2>
          <div id="qr-code-container" class="w-96"></div>
        </div>
        <UForm
          v-else
          :schema="schema"
          :state="state"
          class="flex w-full flex-col gap-4 sm:gap-6 lg:max-w-96"
          @submit="onSubmit"
        >
          <h2
            ref="titleRef2"
            class="text-highlighted text-center text-xl font-bold"
          >
            手机号登录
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
          <UButton loading-auto type="submit" class="justify-center">
            登录 / 注册
          </UButton>
          <div class="text-center text-sm">
            登录或注册即代表同意<a class="text-secondary">《用户协议》</a
            ><a class="text-secondary">《隐私政策》</a>
          </div>
          <USeparator class="lg:hidden" color="primary" label="或者" />
          <div class="flex justify-center gap-4 sm:gap-6 lg:hidden">
            <UButton
              color="primary"
              class="rounded-full"
              icon="lucide:github"
            />
            <UButton
              color="primary"
              class="rounded-full"
              icon="lucide:facebook"
            />
            <UButton
              color="primary"
              class="rounded-full"
              icon="lucide:twitter"
            />
            <UButton
              color="primary"
              class="rounded-full"
              icon="lucide:linkedin"
            />
          </div>
        </UForm>
      </div>
      <img
        :class="isWxLoginMode ? 'rounded-l-xl' : 'rounded-r-xl'"
        class="item h-full w-1/2"
        src="/images/image.jpg"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { FormSubmitEvent } from '@nuxt/ui'
import { createLayout, animate, stagger, splitText } from 'animejs'
import { storeToRefs } from 'pinia'
import {
  computed,
  nextTick,
  onMounted,
  reactive,
  ref,
  useTemplateRef
} from 'vue'
import * as z from 'zod'

import { useUserStore } from '@/store'
import { delay } from '@/utils'

let layout = null
const titleRef = useTemplateRef('titleRef')
const titleRef2 = useTemplateRef('titleRef2')
const titleRef3 = useTemplateRef('titleRef3')
const { isMobile } = storeToRefs(useUserStore())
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
const loginMode = ref<'phoneLogin' | 'wxLogin'>('phoneLogin')
const isWxLoginMode = computed(() => loginMode.value === 'wxLogin')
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

const onSwapPosition = () => {
  if (!layout) {
    layout = createLayout('.container')
  }

  layout.update(({ root }) => {
    const [a, b] = [...root.querySelectorAll('.item')]
    root.appendChild(b)
    root.appendChild(a)
  })
}

const onSwap = async () => {
  loginMode.value = isWxLoginMode.value ? 'phoneLogin' : 'wxLogin'
  onSwapPosition()
  await nextTick()
  const _isWxLoginMode = isWxLoginMode.value
  animateTitle(_isWxLoginMode ? titleRef3.value : titleRef2.value)

  if (_isWxLoginMode) {
    // @ts-ignore
    new WxLogin({
      self_redirect: true,
      id: 'qr-code-container',
      appid: 'wx520c15f417810387',
      scope: 'snsapi_login',
      redirect_uri: 'http://localhost:5173/',
      state: '',
      style: '',
      href: '',
      stylelite: 1,
      onReady: function (isReady) {
        console.log(isReady)
      }
    })
  }
}

const animateTitle = el => {
  const { chars } = splitText(el, { words: false, chars: true })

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
    ease: 'inOutCirc'
    // loop: false
  })
}

onMounted(() => {
  animateTitle(isMobile.value ? titleRef.value : titleRef2.value)
})
</script>

<style>
/* Hide the password reveal button in Edge */
::-ms-reveal {
  display: none;
}
</style>

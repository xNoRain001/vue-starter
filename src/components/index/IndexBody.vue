<template>
  <div class="grid grid-cols-3 gap-4 sm:gap-6">
    <UBlogPost
      v-for="({ title, image, audio }, index) in posts"
      @click="onClick(audio)"
      :title="title"
      :image="image"
      :key="index"
      :ui="{
        title: 'text-primary text-center text-base',
        image: 'object-center'
      }"
    />
  </div>
  <audio hidden ref="audioRef"></audio>
</template>

<script lang="ts" setup>
import { ref, useTemplateRef } from 'vue'

const audioRef = useTemplateRef('audioRef')
const playingURL = ref('')
const posts = [
  {
    title: '猫猫过来',
    image: '/images/猫猫快过来.jpeg',
    audio: '/audio/猫猫快过来.mp3'
  },
  {
    title: '我很生气',
    image: '/images/我很生气.jpeg',
    audio: '/audio/我很生气.mp3'
  },
  {
    title: '老鼠吱吱',
    image: '/images/老鼠吱吱声.jpeg',
    audio: '/audio/老鼠吱吱声.mp3'
  },
  {
    title: '鸟叫声',
    image: '/images/鸟叫声.jpeg',
    audio: '/audio/鸟叫声.mp3'
  },
  {
    title: '握手',
    image: '/images/握手.jpg',
    audio: '/audio/握手.mp3'
  }
  // 呼噜 罐头 骂人
]

const onClick = (audio: string) => {
  const audioElm = audioRef.value

  try {
    if (playingURL.value === audio) {
      // 未播放完成时点击相同的音频，停止播放
      playingURL.value = ''
      audioElm.pause()
      audioElm.currentTime = 0
    } else {
      playingURL.value = audio
      audioElm.src = audio
      audioElm.play()
    }
  } catch (error) {
    console.log(error.message)
  }
}
</script>

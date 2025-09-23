import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import axios from 'axios'
import global_ from './config/global'
import router from './router'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
const app = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
	app.component(key, component)
}

/*
axios，element-plus和自动导入,elemrnt-inco都已安装 three
animate.css已安装局部引入
marked已安装
*/
app.config.globalProperties.$http = axios
app.config.globalProperties.$global = global_.data
app.config.globalProperties.$uploadImg = async function (file) {
	let data = new FormData()
	let picbedUrl = '/picbed/upload'
	data.append('smfile', file)
	data.append('format', 'json')
	const res = await axios({
		url: picbedUrl,
		method: 'post',
		headers: {
			'Authorization': 'ccqTL2dsIFjUxNoKyNRt2JgSfxcBNrA0',
			'Content-Type': 'multipart/form-data'
		},
		data: data,
	})
	if (res.data.success) {
		return res.data.data.url
	} else {
		this.$message.error('上传失败')
		console.log(res)
	}
}

app.use(router)

app.mount('#app')
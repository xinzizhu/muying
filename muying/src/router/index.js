import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage/index.vue'
import HomeView from '../pages/HomePage/HomeView.vue'
//1
import History from '../pages/HomePage/Introduction/history/index.vue'
import First from '../pages/HomePage/Introduction/history/first.vue'
import Second from '../pages/HomePage/Introduction/history/second.vue'
import Third from '../pages/HomePage/Introduction/history/third.vue'
//2
import ArtIndex from '../pages/HomePage/Introduction/art/index.vue'
import Sculpt from '../pages/HomePage/Introduction/art/sculpt.vue'
import Perform from '../pages/HomePage/Introduction/art/perform.vue'
import Light from '../pages/HomePage/Introduction/art/light.vue'
//3
import MakeIndex from '../pages/HomePage/Introduction/make/index.vue'
//4
import PerformIndex from '../pages/HomePage/Introduction/perform/index.vue'
import Daitai from '../pages/HomePage/Introduction/perform/Daitai.vue'
import Chengxv from '../pages/HomePage/Introduction/perform/Chengxv.vue'
import Yanyuan from '../pages/HomePage/Introduction/perform/Yanyuan.vue'
import Caozuo from '../pages/HomePage/Introduction/perform/Caozuo.vue'
import Xingshi from '../pages/HomePage/Introduction/perform/Xingshi.vue'
import Jvmu from '../pages/HomePage/Introduction/perform/Jvmu.vue'
//社区
import ForumPageIndex from '../pages/ForumPage/index.vue'
import ArticlePage from '../pages/ForumPage/ArticlePage.vue'
import ForumPageHome from '../pages/ForumPage/ForumPageHome.vue'

//博物馆
import MuseumIndex from '../pages/museum/indec.vue'

//创作
import CreateIndex from '../pages/create/index.vue'

//游戏
import GameIndex from '../pages/game/index.vue'
import GameIntroduce from '../pages/game/Introduce.vue'

//用户
import UserIndex from '../pages/user/index.vue'
import UserHome from '../pages/user/userHome.vue'



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: HomePage,
      children: [
        {
          path: 'homeView',
          component: HomeView,
        },
        {
          path: 'history',
          component: History,
          children:[
           {
            path:'qiyuan',
            component:First,
           },
           {
            path:'fazhan',
            component:Second,
           },
           {
            path:'chuanbo',
            component:Third
           },
          ],
          redirect: '/history/qiyuan',
        },
        {
          path: 'art',
          component: ArtIndex,
          children:[
           {
            path:'zaoxing',
            component:Sculpt,
           },
           {
            path:'biaoyan',
            component:Perform,
           },
           {
            path:'guangying',
            component:Light,
           },
          ],
          redirect: '/art/zaoxing'
        },
        {
          path:'make',
          component:MakeIndex,
        },
        {
          path:'perform',
          component:PerformIndex,
          children:[
            {
              path:'datai',
              component:Daitai
            },
            {
              path:'chengxv',
              component:Chengxv
            },
            {
              path:'yanyuan',
              component:Yanyuan
            },
            {
              path:'caozuo',
              component:Caozuo
            },
            {
              path:'xingshi',
              component:Xingshi
            },
            {
              path:'jvmu',
              component:Jvmu
            },
          ],
          redirect: '/perform/datai',
        },
      ],
      redirect: '/homeView',
    },
    {
      path: '/forum',
      component: ForumPageIndex,
      children: [
        {
          path: 'forumPageHome',
          component: ForumPageHome,
        },
        {
          path: 'articlePage/:id',
          component: ArticlePage,
        },
      ],
      redirect: '/forum/forumPageHome',
    },
    {
      path: '/create',
      component:CreateIndex,
    },
    {
      path:'/museum',
      component:MuseumIndex,
    },
    {
      path:'/game',
      component:GameIndex,
      children:[
        {
          path:'introduce',
          component:GameIntroduce
        },
      ], 
      redirect: '/game/introduce',
    },




    {
      path:'/user',
      component:UserIndex,
      children:[
        {
          path:'home',
          component:UserHome,
        }
      ],
      redirect:'/user/home',
    }
  ],
})

router.afterEach((to, from, next) => {
  document.querySelector("body").setAttribute("style", "overflow: auto !important;")
  window.scrollTo(0, 0)
});

export default router

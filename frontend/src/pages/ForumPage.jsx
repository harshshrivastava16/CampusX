import React from 'react'
import { Button } from '../components/ui/button'
import { motion } from 'framer-motion'

const ForumPage = () => {
  const discussions = [
    {
      id: 1,
      title: 'Best study spots on campus?',
      author: 'Alex Turner',
      time: '2 hours ago',
      replies: 12,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJeM7EmiNGErXgobbuJbApDLpiK5VW_uKnygpQCW4yBIOzPwaEX_HEhhI_DqgRiz2bOdkyUQ-9ZEHia7XkjQqYF3z7_dZgzebZn--w6p6jgwZ5qDzYrxDgwtwDLVgqJWy_bzd7_1hXpg1CCQnKxDcHWnFJAijoI0JFnFvGrTdC9wUn9udqg0JBWKq1OThBAzP2SAPYh9qXXAFeiyQP7N9YUufpbUUiOSGTmFvjt6egQ0R6NPEx4mti8hFHska4hYfg7AOReIQ0DsJF'
    },
    {
      id: 2,
      title: 'Looking for a roommate for next semester',
      author: 'Olivia Bennett',
      time: '1 day ago',
      replies: 8,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLQmWr8rrfQZYM5Rjgga2Atl7k0eVUarz6E5zZIZ5lEw14XPOYA-FhoK7r9r0U12tg9ktG0k6GfNhXRgN6lCNt_AFZsyEQPA9hx660XBMSFr95y_49Qih0DL5SsCY2N4garnZ_88Sg8-x-ihKXiOJcBOf4vAWq7TfAp9DpsWbt73qG65e3pUAByDJyHosvjcTry-vXvM3hDbAC9dVvIQsLXmwjro6MwkoeIiL1D2vIesF2gZk-tQm41yxQ_RGRF2ARZR7V-FmykS7B'
    },
    {
      id: 3,
      title: 'Tips for balancing academics and extracurriculars',
      author: 'Ethan Carter',
      time: '3 days ago',
      replies: 15,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcq7Jw41XnQcn2AE4fuH3tj3De1exNjvloOfY4CCUTYwMgq6vSIhBS2TxwTrnGhdZhfG1qY5kMA2X6N6_3zW8MewMqH_5P619sx054PSQykVK8zYmTs0Che_zv1dfa-lopf8Ful2wJaOxLfB0HIMcJ9NjDWsuUybiY736mDZ_fVA-UfPuRtL8phM3O38Aaf2S-9yvKjkEvW4fno_ob-xfvQMA3V80yrRtOFeikqbm2hA4NOj6Fy4CDX1YHKLGl1GRu4O3hnVoL_7iM'
    },
    {
      id: 4,
      title: 'Feedback on the recent campus event',
      author: 'Sophia Clark',
      time: '5 days ago',
      replies: 20,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJFdA4ZFu9d3Zf-tKtP5FF3N6RZt3yQs14ao_nie1R8yfDxW8lMbowezJGUCFpm7DRopsQ053Y_k5nEltLkvK4WOOOAE18IPwURgjT8kHEW2BKTQW4_774HUU23qA91l0mO2NSrUrOF0Y22cHMRZDPFxuvL1_mvR0jxQ1HPzhVWkp0O95-uPYIMERMGPLhB8MHYpR73t_6yH14YiqLhLD5Btnw2OtyeE1SHz_6QV7Re4v3h9wFTAevStIsyq7m3rx3cVD8H9CPdY3B'
    },
    {
      id: 5,
      title: 'Lost and found - found a wallet near the library',
      author: 'Noah Davis',
      time: '1 week ago',
      replies: 5,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkBubnADXqiLXREtsTgwKvf4WKOW950GLvKX_wvUr-GE6kFTr1n_jY2NvOjaDS-26KPiXq7r6kgiflsF6XLTT6a5Ly5-gUPmo26snTQZMGf-g99J0ZN267FGLhLGvfDzwtlBf-f76M59actg5sVnuEl9bw7ZsaRMddYUUb9iQ86Teiny0fB24Y3Kjg0lqnIlznsRhqwKuXnLxDXqqx-IFXWoHg8VNimdF_J9WMwTNuZf5EPVB2lS6I64DUcYVvNYUj0Crt20XvPTMo'
    }
  ]

  const recentPosts = [
    {
      id: 1,
      title: 'Looking for study group members for the upcoming exam',
      author: 'Ava Foster',
      time: '2 weeks ago',
      replies: 10,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMdBCGh89ibJCXb27Owx7roke54QjJbW7cNofH9zYyCF7Uvml1pOxJry3nRUUy9DXx4HvjTs1j8JxlR7bhwRVZdmeegJqojruI7wBcOyVHCL3GPYxOW6f6vvZYd5boE8VOphaMHZdMtlp1G61mheEe9lv3HxHLnnBpVH5KoR7VM2nOiZhTvr2hW4bTy83C8IZ8n3hM0Ho7WmcfQi1_h_Wlt_0Gq5f4AIp-cqW_THD3pXClzICO7zYsP95LYCnfACxtRTjfuarY0MxL'
    },
    {
      id: 2,
      title: 'Suggestions for campus improvements',
      author: 'Liam Green',
      time: '3 weeks ago',
      replies: 18,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlzXPOVc0H06oKVs8AAW4g1Z6xU6aT6DtVDWA3iVdALmdfbzd1fKtFXxMY053jri1THFafKiBrX7ux4uoGfVT1Drxv1fDOmLjk6C1KsdybgddrR1LNU8OQcarXqPkg-7ENHibfuilfipn_FFKT-ZzESubftEeVhEeXv2Xl_kzLSnk9SiWIJuL_GifR3CGK9DD3Fzqjeo7G5O0gRiI0JCgh5S04MW_qeHqCqhZk3mEHxDPad-1jde4LeCukEaX2ysPIj90G2z4d9jk0'
    },
    {
      id: 3,
      title: 'Share your favorite campus memories',
      author: 'Chloe Harris',
      time: '1 month ago',
      replies: 25,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoM_45dcxmQ2qgEf3CQcThhEaXmWn4AF8kU62mmm0v5LYrFG7_0FDp9eBJFSwmN_lOXun7qxNnff4U5BxMyGoyNZJqChWDvSHVyUsUsmXNRXN0pnceixgV-9qLwr6h-XSzffzF325x8H2XU7i-QuHy1HuW6R_lWF-bj7jyKXAA1zYremMO_iPKldAMBx-ZyZnzFpqFqt0Yiw1FvIrByae8KSP6BFgdTlNFbRdqKr98GJ7AwnvgFth5RsoDLAtP6HgNNsaik4tyWdv2'
    }
  ]

  return (
    <div className="flex flex-col min-h-screen bg-sand-fade">
      <div className="flex flex-1">
        <aside className="w-80 p-4 border-r border-background-light dark:border-background-dark/20 bg-white dark:bg-background-dark flex flex-col justify-between">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3 px-3">
              <div className="bg-cover bg-center rounded-full size-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDbPGjECuQSlM3nhispGUfMc6zZIaZHzsU0xhgeWzqfitxxwZ35u-7veEFB-eBGFn4AYlBA9MJgEJBRL2N5_hb432mVa2sztL5KdFrDzSEKFJciW_hSgtmHCXbvqhnoZUx2jjMwQdibk9yar86yhtNQg1ye5L_-7VRNp0KMclD-qNO5g_Wb-szwOMU0LpV2AL8AWnn67kT4VuLyJ3L5YIq139FZJK2CDDfsdcYgzluBgksde20sPGlBr8oxHsF5vrYWHJWRPvxWDayY")' }}></div>
              <h1 className="text-lg font-bold text-black dark:text-white">CampusConnect</h1>
            </div>
            <nav className="flex flex-col gap-2">
              {/* Navigation links */}
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 dark:bg-primary/20 text-primary dark:text-white" href="#">
                <svg fill="currentColor" height="24" width="24" viewBox="0 0 256 256"><path d="M64.12,147.8a4,4,0,0,1-4,4.2H16a8,8,0,0,1-7.8-6.17,8.35,8.35,0,0,1,1.62-6.93A67.79,67.79,0,0,1,37,117.51a40,40,0,1,1,66.46-35.8,3.94,3.94,0,0,1-2.27,4.18A64.08,64.08,0,0,0,64,144C64,145.28,64,146.54,64.12,147.8Zm182-8.91A67.76,67.76,0,0,0,219,117.51a40,40,0,1,0-66.46-35.8,3.94,3.94,0,0,0,2.27,4.18A64.08,64.08,0,0,1,192,144c0,1.28,0,2.54-.12,3.8a4,4,0,0,0,4,4.2H240a8,8,0,0,0,7.8-6.17A8.33,8.33,0,0,0,246.17,138.89Zm-89,43.18a48,48,0,1,0-58.37,0A72.13,72.13,0,0,0,65.07,212,8,8,0,0,0,72,224H184a8,8,0,0,0,6.93-12A72.15,72.15,0,0,0,157.19,182.07Z"></path></svg>
                <p className="text-sm font-medium">Forum</p>
              </a>
            </nav>
          </div>
        </aside>

        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            {/* 💬 Hero Section */}
            <div className="relative overflow-hidden rounded-b-3xl shadow-md mb-8">
              {/* Animated Gradient Background */}
              <motion.div className="absolute inset-0">
                <motion.div
                  animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-32 -left-20 w-80 h-80 bg-emerald-400/30 rounded-full blur-3xl"
                />
                <motion.div
                  animate={{ x: [0, -40, 0], y: [0, -30, 0], scale: [1, 1.15, 1] }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-0 right-0 w-96 h-96 bg-teal-400/30 rounded-full blur-3xl"
                />
              </motion.div>

              {/* Glassmorphism Overlay */}
              <div className="relative z-10 backdrop-blur-md bg-white/20 border-b border-white/30">
                <div className="py-16 text-center text-gray-900">
                  <motion.h1
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl font-extrabold"
                  >
                    Community Forum
                  </motion.h1>
                  <p className="mt-3 text-lg text-gray-700 font-medium">
                    Connect, discuss, and share ideas 💬
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <Button className="flex items-center justify-center rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold tracking-wide hover:bg-primary/90 transition-colors">
                Start a New Discussion
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-4">Active Discussions</h2>
                <div className="bg-white dark:bg-background-dark/80 rounded-lg shadow-sm">
                  {discussions.map(d => (
                    <a key={d.id} href="#" className="flex items-center gap-4 p-4 border-b border-background-light dark:border-white/10 hover:bg-background-light dark:hover:bg-background-dark/40 transition-colors">
                      <img alt={`${d.author} avatar`} src={d.avatar} className="size-12 rounded-full" />
                      <div className="flex-1">
                        <p className="font-semibold text-black dark:text-white">{d.title}</p>
                        <p className="text-sm text-black/60 dark:text-white/60">Posted by {d.author} · {d.time}</p>
                      </div>
                      <div className="text-sm text-black/60 dark:text-white/60 font-medium">{d.replies} replies</div>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-4">Recent Posts</h2>
                <div className="bg-white dark:bg-background-dark/80 rounded-lg shadow-sm">
                  {recentPosts.map(p => (
                    <a key={p.id} href="#" className="flex items-center gap-4 p-4 border-b border-background-light dark:border-white/10 hover:bg-background-light dark:hover:bg-background-dark/40 transition-colors">
                      <img alt={`${p.author} avatar`} src={p.avatar} className="size-12 rounded-full" />
                      <div className="flex-1">
                        <p className="font-semibold text-black dark:text-white">{p.title}</p>
                        <p className="text-sm text-black/60 dark:text-white/60">Posted by {p.author} · {p.time}</p>
                      </div>
                      <div className="text-sm text-black/60 dark:text-white/60 font-medium">{p.replies} replies</div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default ForumPage

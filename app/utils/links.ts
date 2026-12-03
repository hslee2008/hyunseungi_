import type { NavigationMenuItem } from '@nuxt/ui'

export const navLinks: NavigationMenuItem[] = [{
  label: '홈',
  icon: 'i-lucide-home',
  to: '/'
}, {
  label: '프로젝트',
  icon: 'i-lucide-folder',
  to: '/projects'
}, {
  label: '자료 & 블로그',
  icon: 'i-lucide-file-text',
  to: '/blog'
}, {
  label: '대회',
  icon: 'i-trophy',
  to: '/contest'
}, {
  label: '철학',
  icon: 'i-lucide-user',
  to: '/about'
}]

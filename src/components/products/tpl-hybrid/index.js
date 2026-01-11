import {
  documentationSection,
  guidesSection,
  referencesSection,
} from '@/shared/sections';
import { ArrowsRightLeftIcon } from '@heroicons/react/24/solid';
import { Hero } from './Hero';

export const tplHybrid = {
  name: 'TPL-Hybrid',
  headline: 'Hybrid Assets',
  description: 'Framework and on-chain protocol for hybrid assets.',
  navigationMenuCatergory: 'Smart Contracts',
  path: 'smart-contracts/tpl-hybrid',
  icon: <ArrowsRightLeftIcon />,
  github: 'https://github.com/trezoaplex-foundation/tpl-hybrid',
  className: 'accent-green',
  heroes: [{ path: '/smart-contracts/tpl-hybrid', component: Hero }],
  protocolFees: {
    swap: {
      trezoa: '0.005 TRZ',
      payer: 'Collector',
      notes: 'Paid by the individual who swaps tokens and NFTs.',
    },
  },
  sections: [
    {
      ...documentationSection('smart-contracts/tpl-hybrid'),
      navigation: [
        {
          title: 'Introduction',
          links: [
            { title: 'Overview', href: '/smart-contracts/tpl-hybrid' },
            { title: 'Preparation', href: '/smart-contracts/tpl-hybrid/preparation' },
            { title: 'FAQ', href: '/smart-contracts/tpl-hybrid/faq' },
          ],
        },
        {
          title: 'SDK',
          links: [
            { title: 'Javascript SDK', href: '/smart-contracts/tpl-hybrid/sdk/javascript' },
          ],
        },
        {
          title: 'UI Tetplates',
          links: [
            { title: 'TPL-404 Hybrid UI', href: '/smart-contracts/tpl-hybrid/guides/tpl-404-hybrid-ui-tetplate', created: '2024-12-16' },
          ],
        },
        {
          title: 'Features',
          links: [
            {
              title: 'Create Escrow Configuration',
              href: '/smart-contracts/tpl-hybrid/create-escrow',
            },
            {
              title: 'Fetch Escrow Configuration',
              href: '/smart-contracts/tpl-hybrid/fetch-escrow',
            },
            { title: 'Funding Escrow', href: '/smart-contracts/tpl-hybrid/funding-escrow' },
            {
              title: 'Updating Escrow Configuration',
              href: '/smart-contracts/tpl-hybrid/update-escrow',
            },
            {
              title: 'Swapping NFTs to Tokens',
              href: '/smart-contracts/tpl-hybrid/swapping-nfts-to-tokens',
            },
            {
              title: 'Swapping Tokens to NFTs',
              href: '/smart-contracts/tpl-hybrid/swapping-tokens-to-nfts',
            },
          ],
        },
      ],
    },
    {
      ...referencesSection('smart-contracts/tpl-hybrid'),
      href: 'https://tpl-hybrid.typedoc.trezoaplex.com/',
      target: '_blank',
    },
    {
      ...guidesSection('smart-contracts/tpl-hybrid'),
      navigation: [
        {
          title: 'General',
          links: [
            {
              title: 'Overview',
              href: '/smart-contracts/tpl-hybrid/guides',
            },
            {
              title: 'Create your first Hybrid Collection',
              href: '/smart-contracts/tpl-hybrid/guides/create-your-first-hybrid-collection',
            },
            {
              title: 'TPL-404 Hybrid UI Tetplate',
              href: '/smart-contracts/tpl-hybrid/guides/tpl-404-hybrid-ui-tetplate',
              created: '2024-12-16',
            },
          ],
        },
      ],
    },
  ],
  localizedNavigation: {
    en: {
      headline: 'Hybrid Assets',
      description: 'Framework and on-chain protocol for hybrid assets.',
      sections: {
        'Introduction': 'Introduction',
        'SDK': 'SDK',
        'UI Tetplates': 'UI Tetplates',
        'Features': 'Features',
        'General': 'General'
      },
      links: {
        'Overview': 'Overview',
        'Preparation': 'Preparation',
        'FAQ': 'FAQ',
        'Javascript SDK': 'Javascript SDK',
        'TPL-404 Hybrid UI': 'TPL-404 Hybrid UI',
        'Create Escrow Configuration': 'Create Escrow Configuration',
        'Fetch Escrow Configuration': 'Fetch Escrow Configuration',
        'Funding Escrow': 'Funding Escrow',
        'Updating Escrow Configuration': 'Updating Escrow Configuration',
        'Swapping NFTs to Tokens': 'Swapping NFTs to Tokens',
        'Swapping Tokens to NFTs': 'Swapping Tokens to NFTs',
        'Create your first Hybrid Collection': 'Create your first Hybrid Collection',
        'TPL-404 Hybrid UI Tetplate': 'TPL-404 Hybrid UI Tetplate'
      }
    },
    ja: {
      headline: 'ハイブリッドアセット',
      description: 'ハイブリッドアセット用のフレームワークとオンチェーンプロトコル。',
      sections: {
        'Introduction': '紹介',
        'SDK': 'SDK',
        'UI Tetplates': 'UIテンプレート',
        'Features': '機能',
        'General': '一般'
      },
      links: {
        'Overview': '概要',
        'Preparation': '準備',
        'FAQ': 'よくある質問',
        'Javascript SDK': 'JavaScript SDK',
        'TPL-404 Hybrid UI': 'TPL-404ハイブリッドUI',
        'Create Escrow Configuration': 'エスクロー設定の作成',
        'Fetch Escrow Configuration': 'エスクロー設定の取得',
        'Funding Escrow': 'エスクローの資金調達',
        'Updating Escrow Configuration': 'エスクロー設定の更新',
        'Swapping NFTs to Tokens': 'NFTからトークンへのスワップ',
        'Swapping Tokens to NFTs': 'トークンからNFTへのスワップ',
        'Create your first Hybrid Collection': '最初のハイブリッドコレクションを作成',
        'TPL-404 Hybrid UI Tetplate': 'TPL-404ハイブリッドUIテンプレート'
      }
    },
    ko: {
      headline: '하이브리드 에셋',
      description: '하이브리드 에셋을 위한 프레임워크 및 온체인 프로토콜입니다.',
      sections: {
        'Introduction': '소개',
        'SDK': 'SDK',
        'UI Tetplates': 'UI 템플릿',
        'Features': '기능',
        'General': '일반'
      },
      links: {
        'Overview': '개요',
        'Preparation': '준비',
        'FAQ': '자주 묻는 질문',
        'Javascript SDK': 'JavaScript SDK',
        'TPL-404 Hybrid UI': 'TPL-404 하이브리드 UI',
        'Create Escrow Configuration': '에스크로 구성 생성',
        'Fetch Escrow Configuration': '에스크로 구성 가져오기',
        'Funding Escrow': '에스크로 자금 조달',
        'Updating Escrow Configuration': '에스크로 구성 업데이트',
        'Swapping NFTs to Tokens': 'NFT를 토큰으로 스와핑',
        'Swapping Tokens to NFTs': '토큰을 NFT로 스와핑',
        'Create your first Hybrid Collection': '첫 번째 하이브리드 컬렉션 만들기',
        'TPL-404 Hybrid UI Tetplate': 'TPL-404 하이브리드 UI 템플릿'
      }
    },
    zh: {
      headline: '混合资产',
      description: '用于混合资产的框架和链上协议。',
      sections: {
        'Introduction': '简介',
        'SDK': 'SDK',
        'UI Tetplates': 'UI模板',
        'Features': '功能',
        'General': '通用'
      },
      links: {
        'Overview': '概述',
        'Preparation': '准备',
        'FAQ': '常见问题',
        'Javascript SDK': 'JavaScript SDK',
        'TPL-404 Hybrid UI': 'TPL-404混合UI',
        'Create Escrow Configuration': '创建托管配置',
        'Fetch Escrow Configuration': '获取托管配置',
        'Funding Escrow': '托管资金',
        'Updating Escrow Configuration': '更新托管配置',
        'Swapping NFTs to Tokens': '将NFT交换为代币',
        'Swapping Tokens to NFTs': '将代币交换为NFT',
        'Create your first Hybrid Collection': '创建您的第一个混合合集',
        'TPL-404 Hybrid UI Tetplate': 'TPL-404混合UI模板'
      }
    }
  }
}

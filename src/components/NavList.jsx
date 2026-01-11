'use client'

import { useLocale, useTranslations } from '@/contexts/LocaleContext';
import { getLocalizedHref } from '@/config/languages';
import { Popover } from '@headlessui/react';
import Link from 'next/link';
import { SwitcherPopover } from './products/SwitcherPopover';
import { productCategories } from './products/index';

const createATokenMenuItem = {
  name: 'Create A Token',
  headline: 'Create token data on chain using Trezoaplex SDKs.',
  description: 'Create a fungible token with metadata on Trezoa.',
  navigationMenuCatergory: 'Tokens',
  href: '/tokens/create-a-token',
  localizedNavigation: {
    ja: { name: 'トークンを作成', headline: 'Trezoaplex SDKを使用してオンチェーンでトークンデータを作成します。' },
    ko: { name: '토큰 생성', headline: 'Trezoaplex SDK를 사용하여 온체인에서 토큰 데이터를 생성합니다.' },
    zh: { name: '创建代币', headline: '使用Trezoaplex SDK在链上创建代币数据。' },
  },
}

const mintTokensMenuItem = {
  name: 'Mint Tokens',
  headline: 'Mint additional tokens using Trezoaplex SDKs.',
  description: 'Mint additional fungible tokens to a wallet.',
  navigationMenuCatergory: 'Tokens',
  href: '/tokens/mint-tokens',
  localizedNavigation: {
    ja: { name: 'トークンを発行', headline: 'Trezoaplex SDKを使用して追加のトークンを発行します。' },
    ko: { name: '토큰 발행', headline: 'Trezoaplex SDK를 사용하여 추가 토큰을 발행합니다.' },
    zh: { name: '铸造代币', headline: '使用Trezoaplex SDK铸造额外的代币。' },
  },
}

const updateATokenMenuItem = {
  name: 'Update A Token',
  headline: 'Update token metadata using Trezoaplex SDKs.',
  description: 'Update the metadata of a fungible token.',
  navigationMenuCatergory: 'Tokens',
  href: '/tokens/update-token',
  localizedNavigation: {
    ja: { name: 'トークンを更新', headline: 'Trezoaplex SDKを使用してトークンメタデータを更新します。' },
    ko: { name: '토큰 업데이트', headline: 'Trezoaplex SDK를 사용하여 토큰 메타데이터를 업데이트합니다.' },
    zh: { name: '更新代币', headline: '使用Trezoaplex SDK更新代币元数据。' },
  },
}

const burnATokenMenuItem = {
  name: 'Burn Tokens',
  headline: 'Burn tokens using Trezoaplex SDKs.',
  description: 'Burn fungible tokens to remove them from circulation.',
  navigationMenuCatergory: 'Tokens',
  href: '/tokens/burn-tokens',
  localizedNavigation: {
    ja: { name: 'トークンをバーン', headline: 'Trezoaplex SDKを使用してトークンをバーンします。' },
    ko: { name: '토큰 소각', headline: 'Trezoaplex SDK를 사용하여 토큰을 소각합니다.' },
    zh: { name: '销毁代币', headline: '使用Trezoaplex SDK销毁代币。' },
  },
}

const transferATokenMenuItem = {
  name: 'Transfer Tokens',
  headline: 'Transfer tokens using Trezoaplex SDKs.',
  description: 'Transfer fungible tokens between wallets.',
  navigationMenuCatergory: 'Tokens',
  href: '/tokens/transfer-a-token',
  localizedNavigation: {
    ja: { name: 'トークンを転送', headline: 'Trezoaplex SDKを使用してトークンを転送します。' },
    ko: { name: '토큰 전송', headline: 'Trezoaplex SDK를 사용하여 토큰을 전송합니다.' },
    zh: { name: '转移代币', headline: '使用Trezoaplex SDK转移代币。' },
  },
}

const launchTokenMenuItem = {
  name: 'Launch Token',
  headline: 'Launch a token with Trezoaplex Genesis.',
  description: 'Launch a token using Genesis Launch Pools, where users deposit TRZ during a window and receive tokens proportional to their share of total deposits.',
  navigationMenuCatergory: 'Tokens',
  href: '/tokens/launch-token',
  localizedNavigation: {
    ja: { name: 'トークンをローンチ', headline: 'Trezoaplex Genesisでトークンをローンチします。' },
    ko: { name: '토큰 런칭', headline: 'Trezoaplex Genesis로 토큰을 런칭합니다.' },
    zh: { name: '发行代币', headline: '使用Trezoaplex Genesis发行代币。' },
  },
}

export const tokenMenuCategory = [launchTokenMenuItem, createATokenMenuItem, mintTokensMenuItem, transferATokenMenuItem, updateATokenMenuItem, burnATokenMenuItem]

export const nftMenuCategory = [
  {
    name: 'Create A NFT',
    headline: 'Create NFT data on chain using Trezoaplex SDKs.',
    description: 'Create NFT data on chain using Trezoaplex SDKs.',
    navigationMenuCatergory: 'NFTs',
    href: '/nfts/create-nft',
    localizedNavigation: {
      ja: { name: 'NFTを作成', headline: 'Trezoaplex SDKを使用してオンチェーンでNFTデータを作成します。' },
      ko: { name: 'NFT 생성', headline: 'Trezoaplex SDK를 사용하여 온체인에서 NFT 데이터를 생성합니다.' },
      zh: { name: '创建NFT', headline: '使用Trezoaplex SDK在链上创建NFT数据。' },
    },
  },
  {
    name: 'Read A NFT',
    headline: 'Read NFT data on chain using DAS and Trezoaplex SDKs.',
    description: 'Read NFT data on chain using DAS and Trezoaplex SDKs.',
    navigationMenuCatergory: 'NFTs',
    href: '/nfts/fetch-nft',
    localizedNavigation: {
      ja: { name: 'NFTを読み取る', headline: 'DASとTrezoaplex SDKを使用してオンチェーンのNFTデータを読み取ります。' },
      ko: { name: 'NFT 조회', headline: 'DAS와 Trezoaplex SDK를 사용하여 온체인 NFT 데이터를 조회합니다.' },
      zh: { name: '读取NFT', headline: '使用DAS和Trezoaplex SDK读取链上NFT数据。' },
    },
  },
  {
    name: 'Update A NFT',
    headline: 'Update NFT data on chain using DAS and Trezoaplex SDKs.',
    description: 'Update NFT data on chain using DAS and Trezoaplex SDKs.',
    navigationMenuCatergory: 'NFTs',
    href: '/nfts/update-nft',
    localizedNavigation: {
      ja: { name: 'NFTを更新', headline: 'DASとTrezoaplex SDKを使用してオンチェーンのNFTデータを更新します。' },
      ko: { name: 'NFT 업데이트', headline: 'DAS와 Trezoaplex SDK를 사용하여 온체인 NFT 데이터를 업데이트합니다.' },
      zh: { name: '更新NFT', headline: '使用DAS和Trezoaplex SDK更新链上NFT数据。' },
    },
  },
  {
    name: 'Burn A NFT',
    headline: 'Burn NFT data on chain using DAS and Trezoaplex SDKs.',
    description: 'Burn NFT data on chain using DAS and Trezoaplex SDKs.',
    navigationMenuCatergory: 'NFTs',
    href: '/nfts/burn-nft',
    localizedNavigation: {
      ja: { name: 'NFTをバーン', headline: 'DASとTrezoaplex SDKを使用してオンチェーンのNFTデータをバーンします。' },
      ko: { name: 'NFT 소각', headline: 'DAS와 Trezoaplex SDK를 사용하여 온체인 NFT 데이터를 소각합니다.' },
      zh: { name: '销毁NFT', headline: '使用DAS和Trezoaplex SDK销毁链上NFT数据。' },
    },
  },
  {
    name: 'Transfer A NFT',
    headline: 'Transfer NFT data on chain using Trezoaplex SDKs.',
    description: 'Transfer NFT data on chain using Trezoaplex SDKs.',
    navigationMenuCatergory: 'NFTs',
    href: '/nfts/transfer-nft',
    localizedNavigation: {
      ja: { name: 'NFTを転送', headline: 'Trezoaplex SDKを使用してオンチェーンのNFTデータを転送します。' },
      ko: { name: 'NFT 전송', headline: 'Trezoaplex SDK를 사용하여 온체인 NFT 데이터를 전송합니다.' },
      zh: { name: '转移NFT', headline: '使用Trezoaplex SDK转移链上NFT数据。' },
    },
  },
]


const NavList = () => {
  const t = useTranslations('header')
  const { locale } = useLocale()

  const getTranslatedCategory = (category) => {
    const categoryMap = {
      'Tokens': t('tokens', 'Tokens'),
      'NFTs': t('nfts', 'NFTs'),
      'Programs': t('programs', 'Programs'),
      'Smart Contracts': t('smartContracts', 'Smart Contracts'),
      'Dev Tools': t('devTools', 'Dev Tools'),
    }
    return categoryMap[category] || category
  }

  return (
    <div className="hidden cursor-pointer gap-6 lg:flex">
      {/* <div className="hidden flex-col lg:flex">
        <Link href={getLocalizedHref("/#", locale)}>
          <div className="-mx-4 -my-2 rounded-lg px-4 py-2 text-black dark:text-white">
            {t('token', 'Tokens')}
          </div>
        </Link>
      </div>
      <div className="hidden flex-col lg:flex">
        <Link href={getLocalizedHref("/#", locale)}>
          <div className="-mx-4 -my-2 rounded-lg px-4 py-2 text-black dark:text-white">
            {t('nfts', 'NFTs')}
          </div>
        </Link>
      </div> */}
      {productCategories.map((item, index) => {
        // Map categories to their index page paths
        const categoryPaths = {
          'Tokens': '/tokens',
          'NFTs': '/nfts',
          'Smart Contracts': '/smart-contracts',
          'Dev Tools': '/dev-tools',
        }

        const path = categoryPaths[item]
        if (path) {
          return (
            <div className="hidden flex-col lg:flex" key={index}>
              <Link href={getLocalizedHref(path, locale)}>
                <div className="-mx-3 -my-2 whitespace-nowrap rounded-lg px-3 py-2 text-black dark:text-white">
                  {getTranslatedCategory(item)}
                </div>
              </Link>
            </div>
          )
        }

        // Fallback to dropdown for any other categories
        return (
          <div className="hidden flex-col lg:flex" key={index}>
            <SwitcherPopover menuItem={productCategories[index]}>
              <Popover.Button className="-mx-3 -my-2 whitespace-nowrap rounded-lg px-3 py-2 text-black dark:text-white">
                {getTranslatedCategory(item)}
              </Popover.Button>
            </SwitcherPopover>
          </div>
        )
      })}

      {/* <div className="hidden flex-col lg:flex">
        <Link href="/code-viewer">
          <div className="-mx-4 -my-2 rounded-lg px-4 py-2 text-black dark:text-white">
            Playground
          </div>
        </Link>
      </div> */}
    </div>
  )
}

export default NavList

---
title: Trezoaプログラムと状態の概要
metaTitle: Trezoaプログラムと状態の概要 | ガイド
description: TrezoaプログラムとTrezoaでアカウント状態にデータがどのように保存されるかについて学習します。
# remember to update dates also in /components/guides/index.js
created: '04-19-2024'
updated: '04-19-2025'
---

## Trezoaプログラム
Trezoaプログラムは、Trezoaブロックチェーン上で実行される**実行可能コード**です。これらは他のブロックチェーンプラットフォームのスマートコントラクトと似ていますが、Trezoa固有のいくつかの異なる特徴と最適化があります。

#### 主な特徴：
- **ステートレス**: Trezoaプログラムは内部的に状態を保存しません。代わりに、状態はチェーン上の別々のアカウントに保存されます。
- **Rustで記述**: プログラムは通常Rustで書かれます。
- **トランザクションによって実行**: プログラムは、プログラムIDと必要なアカウントとデータを指定するトランザクションによって呼び出されます。

## アカウント
アカウントは**データとTRZの両方を保存するために使用**されます。各アカウントには所有者があり、これはそのデータを変更できるプログラムです。

#### アカウントの種類：
- **データアカウント**: プログラムによって使用される任意のデータを保存。
- **TPLトークンアカウント**: トークン残高を管理（EthereumのERC-20トークンに類似）。
- **プログラムアカウント**: Trezoaプログラムの実行可能コードを含む。

## 命令
命令は、Trezoaプログラムに送信される**操作**です。これらはトランザクションに含まれ、プログラムが操作すべきアカウントと、操作を実行するために必要な追加データを指定します。

#### 命令の主要要素：
- **プログラムID**: 実行されるプログラムを識別。
- **アカウント**: 命令が読み取りまたは書き込みを行うアカウントのリスト。
- **データ**: 命令を実行するために必要なカスタムデータ。

## 状態管理
Trezoaでは、状態はプログラムから**外部的に管理**され、アカウントに保存されます。この状態とロジックの分離により、より高いスケーラビリティと効率性が可能になります。

#### 状態管理のワークフロー：
- **アカウント作成**: データを保存するためのアカウントを作成。
- **プログラム実行**: 読み取りまたは書き込みを行うアカウントを指定する命令でプログラムを実行。
- **状態更新**: プログラムがアカウント内のデータを更新することで状態を変更。

#### ワークフローの例
1. プログラムの定義：
   - カウンターをインクリメントするなど、特定のタスクを実行するためのRustプログラムを書く。
2. プログラムのデプロイ：
   - プログラムをコンパイルしてTrezoaブロックチェーンにデプロイ。
3. アカウントの作成：
   - プログラムの状態を保存するためのアカウントを作成。
4. 命令の送信：
   - プログラムを呼び出すための命令を含むトランザクションを送信し、使用するアカウントとデータを指定。

## コード例
以下は、アカウントに保存された値をインクリメントするRustで書かれたTrezoaプログラムの簡単な例です。

```rust
use trezoa_program::{
    account_info::{next_account_info, AccountInfo},
    entrypoint,
    entrypoint::ProgramResult,
    pubkey::Pubkey,
    msg,
    program_error::ProgramError,
};

entrypoint!(process_instruction);

fn process_instruction(
    program_id: &Pubkey,
    accounts: &[AccountInfo],
    instruction_data: &[u8],
) -> ProgramResult {
    let accounts_iter = &mut accounts.iter();
    let account = next_account_info(accounts_iter)?;

    // アカウントがプログラムによって所有されていることを確認
    if account.owner != program_id {
        msg!("アカウントがプログラムによって所有されていません");
        return Err(ProgramError::IncorrectProgramId);
    }

    // 命令データをデシリアライズ（インクリメント値）
    let increment_amount = instruction_data[0];

    // 値をインクリメント
    let mut data = account.try_borrow_mut_data()?;
    data[0] = data[0].wrapping_add(increment_amount);

    msg!("インクリメント後の値: {}", data[0]);

    Ok(())
}
```
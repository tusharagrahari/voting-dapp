import {
  Blockhash,
  createSolanaClient,
  createTransaction,
  generateKeyPairSigner,
  Instruction,
  isSolanaError,
  KeyPairSigner,
  signTransactionMessageWithSigners,
} from 'gill'
import {
  fetchVotingdapp,
  getCloseInstruction,
  getDecrementInstruction,
  getIncrementInstruction,
  getInitializeInstruction,
  getSetInstruction,
} from '../src'
// @ts-ignore error TS2307 suggest setting `moduleResolution` but this is already configured
import { loadKeypairSignerFromFile } from 'gill/node'
import { Votingdapp } from '../target/types/votingdapp';
import { BankrunProvider, startAnchor } from "anchor-bankrun";
import { PublicKey } from '@solana/web3.js';
import * as anchor from '@coral-xyz/anchor';
import { BN, Program } from "@coral-xyz/anchor";
import { describe, it } from 'node:test';
const IDL = require('../target/idl/votingdapp.json');

const PROGRAM_ID = new PublicKey("JAVuBXeBZqXNtS73azhBDAoYaaAFfo4gWXoZe2e7Jf8H");// Replace with your deployed program ID

const { rpc, sendAndConfirmTransaction } = createSolanaClient({ urlOrMoniker: process.env.ANCHOR_PROVIDER_URL! })

describe('votingdapp', () => {
  
  it('Initialize Poll', async () => {
    const context = await startAnchor("", [{name: "Votingdapp", programId: PROGRAM_ID}], []);
    const provider = new BankrunProvider(context);

    const program = new Program<Votingdapp>(
      IDL, 
      provider,
    );

    await program.methods.initialize(
      new anchor.BN(1), // poll_id
      "What is your favorite programming language?", // description
      new anchor.BN(0), // poll_start (current time)
      new anchor.BN(1759508293) // poll_end (some future time)
    ).rpc();

});
});

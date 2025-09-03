#![allow(clippy::result_large_err)]

use anchor_lang::prelude::*;

declare_id!("JAVuBXeBZqXNtS73azhBDAoYaaAFfo4gWXoZe2e7Jf8H");

#[program]
pub mod votingdapp {
    use super::*;

    pub fn initialize(_ctx: Context<InitializePoll>) -> Result<()> {
        Ok(())
    }
}


#[derive(Accounts)]
#[instruction(poll_id: u64)]
pub struct InitializePoll<'a> {
    #[account(mut)]
    pub signer: Signer<'a>,
    #[account(
        init,
        payer = signer,
        space = 8 + 8 + 4 + 200 + 8 + 8 + 8, // Adjust space as needed
        seeds = [poll_id.to_le_bytes().as_ref()],
        bump
    )]
    pub poll: Account<'a, Poll>,
    pub system_program: Program<'a, System>,
}

#[account]
#[derive(InitSpace)]
pub struct Poll {
    pub poll_id: u64,
    #[max_len(200)]
    pub description: String,
    pub poll_start: i64,
    pub poll_end: i64,
    pub candidate_amount: u64
}

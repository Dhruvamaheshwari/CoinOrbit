import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import db from "@/app/db";
import { Keypair } from "@solana/web3.js";

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google") return false;

      const email = user.email;
      if (!email) return false;

      const existingUser = await db.user.findUnique({
        where: { username: email },
      });

      if (!existingUser) {
        const keypair = Keypair.generate();

        await db.user.create({
          data: {
            username: email,
            provider: "Google",
            solWallet: {
              create: {
                publicKey: keypair.publicKey.toBase58(),
                privateKey: Buffer.from(keypair.secretKey).toString("hex"),
              },
            },
            inrWallet: {
              create: {
                balance: 0,
              },
            },
          },
        });
      }

      return true;
    },

  },
});

export { handler as GET, handler as POST };
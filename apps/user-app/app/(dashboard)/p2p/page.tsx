import { SendCard } from "../../../components/SendCard";
import { P2pTransactions } from "../../../components/P2pTransactions";
import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth";

async function getP2PTransactions() {
    const session = await getServerSession(authOptions);
    const userId = Number(session?.user?.id);
    const txns = await prisma.p2pTransfer.findMany({
        where: {
            OR: [
                { fromUserId: userId },
                { toUserId: userId }
            ]
        },
        orderBy: {
            timestamp: 'desc'
        }
    });

    return txns.map(t => ({
        time: t.timestamp,
        amount: t.amount,
        type: t.fromUserId === userId ? "sent" : "received" as "sent" | "received",
        otherUserId: t.fromUserId === userId ? t.toUserId : t.fromUserId
    }));
}

export default async function() {
    const transactions = await getP2PTransactions();

    return <div className="w-screen">
        <div className="text-4xl text-[#6a51a6] pt-8 mb-8 font-bold">
            P2P Transfer
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 p-4">
            <div>
                <SendCard />
            </div>
            <div>
                <P2pTransactions transactions={transactions} />
            </div>
        </div>
    </div>
}
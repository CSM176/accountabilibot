import { NextApiRequest, NextApiResponse } from "next";
import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'POST') {
        const { name, email } = req.body;
        try {
            const customer = await stripe.customers.create({ name, email });
            res.status(200).json({ customerId: customer.id });
        } catch (err) {
            res.status(500).json({ error: (err as Error).message });
        }
    } else {
        res.setHeader('Allow', 'POST');
        res.status(405).end('Method Not Allowed');
    }
}
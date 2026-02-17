import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

async function generateCodes(count = 10) {
    console.log(`Generating ${count} invitation codes...`);

    const codes = [];
    for (let i = 0; i < count; i++) {
        // Generate a code like "VIGI-A1B2"
        const randomSuffix = crypto.randomBytes(2).toString('hex').toUpperCase();
        codes.push({ code: `VIGI-${randomSuffix}` });
    }

    try {
        const result = await prisma.invitationCode.createMany({
            data: codes,
            skipDuplicates: true, // Skip if code already exists
        });

        console.log(`✅ Successfully added ${result.count} new codes.`);
        console.log("Generated Codes:", codes.map(c => c.code));
    } catch (error) {
        console.error("❌ Error generating codes:", error);
    } finally {
        await prisma.$disconnect();
    }
}

// Get count from command line arg or default to 10
const count = process.argv[2] ? parseInt(process.argv[2]) : 10;
generateCodes(count);

import { NextResponse } from 'next/server';
import { pool } from '../../../lib/db'; // මෙතන path එක වෙනස් කරලා තියෙන්නේ

export async function GET() {
    try {
        const [rows] = await pool.query(`
            SELECT 
                group_name, 
                COUNT(user_id) AS total_users, 
                SUM(converted) AS total_conversions, 
                ROUND((SUM(converted) / COUNT(user_id)) * 100, 2) AS conversion_rate_percentage 
            FROM ab_testing 
            GROUP BY group_name;
        `);

        return NextResponse.json({ success: true, data: rows });
    } catch (error) {
        console.error("Database connection error:", error);
        return NextResponse.json({ success: false, message: "Database Error" }, { status: 500 });
    }
}
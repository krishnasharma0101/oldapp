import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { prompt, media } = body;

        // Scan payload array natively to determine structural compatibilities
        const hasAudio = media && Array.isArray(media) && media.some(m => m.type === "audio");

        if (hasAudio) {
            // DYNAMIC ROUTING MAP: LM Studio strictly crashes when fed native audio bindings.
            // If an audio file triggers the payload, we instantly redirect securely to our custom Python setup.
            const response = await fetch('http://127.0.0.1:11435/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    prompt: prompt || 'Analyze this media attached.',
                    media: media,
                }),
            });

            if (!response.ok) {
                const errorText = await response.text();
                return NextResponse.json({ error: `Python Backend Server Mismatch: Please ensure you are running 'python gemma_backend.py' inside your terminal for voice processing! Details: ${errorText}` }, { status: response.status });
            }

            const data = await response.json();
            return NextResponse.json({ response: data.response });

        } else {
            // LM STUDIO ROUTING: Used strictly for pure Text / Image inferences ensuring blinding fast local pipeline bounds
            const contentArray: any[] = [];

            if (prompt) {
                contentArray.push({ type: "text", text: prompt });
            } else {
                contentArray.push({ type: "text", text: "Analyze this image." });
            }

            if (media && Array.isArray(media)) {
                for (const m of media) {
                    if (m.type === "image") {
                        contentArray.push({
                            type: "image_url",
                            image_url: { url: `data:image/jpeg;base64,${m.data}` }
                        });
                    }
                }
            }

            const response = await fetch('http://192.168.1.5:1234/v1/chat/completions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: 'google/gemma-4-e2b',
                    messages: [{ role: "user", content: contentArray }],
                    temperature: 0.7,
                    stream: false,
                }),
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error("LM Studio API Error:", response.status, errorText);
                return NextResponse.json({ error: `LM Studio Crash Detected: ${errorText}` }, { status: response.status });
            }

            const data = await response.json();
            const finalAnswer = data.choices?.[0]?.message?.content || "No response generated.";

            return NextResponse.json({ response: finalAnswer });
        }

    } catch (error: any) {
        console.error("API Route Execution Error:", error);
        return NextResponse.json({ error: error.message || error.toString() }, { status: 500 });
    }
}

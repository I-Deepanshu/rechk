import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const documentFile = formData.get("documentFile") as File
    const zipFile = formData.get("zipFile") as File | null
    const targetTier = formData.get("targetTier") as string

    if (!documentFile) {
      return NextResponse.json({ error: "Document file is required" }, { status: 400 })
    }

    console.log("Calling Gradio API from server...")

    // Use dynamic import to ensure this only runs on server
    const { Client } = await import("@gradio/client").catch(() => {
      throw new Error("Gradio client not available")
    })

    const client = await Client.connect("JARVIS-JI/RECHK")

    // Prepare ZIP file
    let zipFileToSend: File
    if (zipFile && zipFile.size > 0) {
      zipFileToSend = zipFile
    } else {
      // Create a proper empty ZIP file
      const emptyZipContent = new Uint8Array([
        0x50, 0x4b, 0x05, 0x06, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
        0x00, 0x00, 0x00, 0x00,
      ])
      zipFileToSend = new File([emptyZipContent], "empty.zip", { type: "application/zip" })
    }

    console.log("Making API call with files:", {
      document: { name: documentFile.name, size: documentFile.size, type: documentFile.type },
      zip: { name: zipFileToSend.name, size: zipFileToSend.size, type: zipFileToSend.type },
      targetTier: targetTier,
    })

    // Make the API call
    const result = await client.predict("/predict", {
      file_input: documentFile,
      zip_file: zipFileToSend,
      target_tier: targetTier,
    })

    console.log("API Response received:", result)

    if (result.error) {
      throw new Error(result.error)
    }

    return NextResponse.json({
      success: true,
      data: result.data,
    })
  } catch (error) {
    console.error("Gradio API Error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : "Analysis failed" }, { status: 500 })
  }
}

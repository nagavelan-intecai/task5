import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch("https://itunes.apple.com/search?term=tamil&media=music&limit=25");
    if (!res.ok) {
      throw new Error(`iTunes API responded with status: ${res.status}`);
    }
    const data = await res.json();
    
    // Format iTunes data perfectly for our frontend
    const formattedSongs = data.results.map((item: any) => ({
      id: String(item.trackId),
      title: item.trackName || item.collectionName,
      artist: item.artistName,
      coverUrl: item.artworkUrl100 ? item.artworkUrl100.replace('100x100bb', '600x600bb') : '',
      audioUrl: item.previewUrl
    })).filter((song: any) => song.audioUrl); // Only keep songs with audio previews

    return NextResponse.json({ data: formattedSongs });
  } catch (error) {
    console.error("Error fetching songs:", error);
    return NextResponse.json({ error: "Failed to fetch songs" }, { status: 500 });
  }
}

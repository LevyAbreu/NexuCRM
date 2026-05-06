import { db } from "@/utils/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { NextResponse } from "next/server";

// CREATE (POST)
export async function POST(request: Request) {
  const data = await request.json();
  const docRef = await addDoc(collection(db, "testes"), data);
  return NextResponse.json({ id: docRef.id });
}

// READ (GET)
export async function GET() {
  const querySnapshot = await getDocs(collection(db, "testes"));
  const items = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  return NextResponse.json(items);
}

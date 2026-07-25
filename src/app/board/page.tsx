// src/app/board/page.tsx
"use client";

import Image from "next/image";
import { BOARD_MEMBERS } from "@/data/boardMembers";

export default function BoardPage() {
  return (
    <section className="min-h-screen bg-background/95 py-16">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-5xl font-black text-center text-foreground drop-shadow-xl">
          Board Members
        </h1>
        <p className="mt-4 text-center text-muted-foreground max-w-2xl mx-auto">
          Meet the dedicated individuals guiding Sahaara Sangati.
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {BOARD_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="group relative overflow-hidden rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 shadow-lg transition-transform hover:scale-105"
            >
              <Image
                src={member.img}
                alt={member.name}
                width={300}
                height={300}
                className="object-cover w-full h-64"
              />
              <div className="p-4 text-center">
                <h2 className="text-xl font-semibold text-foreground">
                  {member.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <a
            href="/documents/report.pdf"
            download
            className="inline-block px-8 py-3 bg-primary text-primary-foreground font-bold rounded-full hover:scale-105 transition-transform"
          >
            Download Annual Report (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

import type { ComponentType } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { Spotlight } from "@/components/aceternity/Spotlight";
import {
  ArrowRight,
  Clock,
  Coffee,
  Croissant,
  CupSoda,
  Leaf,
  MapPin,
  MessageCircle,
  ShoppingBag,
  Star,
} from "lucide-react";

const waLink =
  "https://wa.me/6282119272366?text=Halo%20Kopi%20Senja%2C%20saya%20ingin%20memesan.";

type MenuItem = {
  name: string;
  desc: string;
  price: string;
  icon: ComponentType<{ className?: string }>;
  favorite?: boolean;
};

const menu: MenuItem[] = [
  {
    name: "Kopi Senja",
    desc: "Espresso robusta Priangan, susu segar, dan gula aren.",
    price: "Rp 22.000",
    icon: Coffee,
    favorite: true,
  },
  {
    name: "Es Kopi Susu",
    desc: "Kopi dingin creamy dengan manis yang pas, favorit sore hari.",
    price: "Rp 20.000",
    icon: CupSoda,
  },
  {
    name: "Cappuccino",
    desc: "Double shot espresso dengan busa susu lembut.",
    price: "Rp 25.000",
    icon: Coffee,
  },
  {
    name: "Americano",
    desc: "Kopi hitam bersih dari biji arabika lokal, disajikan panas atau dingin.",
    price: "Rp 18.000",
    icon: Coffee,
  },
  {
    name: "Matcha Latte",
    desc: "Matcha premium dengan susu segar, cocok untuk yang bukan pecinta kopi.",
    price: "Rp 24.000",
    icon: CupSoda,
  },
  {
    name: "Croissant Butter",
    desc: "Pastri renyah berlapis mentega, teman terbaik secangkir kopi.",
    price: "Rp 17.000",
    icon: Croissant,
  },
];

const advantages = [
  {
    title: "Biji Kopi Lokal",
    desc: "Bekerja sama dengan petani kopi Garut dan Priangan untuk biji segar setiap minggu.",
    icon: Leaf,
  },
  {
    title: "Buka Sampai Malam",
    desc: "Tempat singgah setelah kuliah atau kerja, buka setiap hari pukul 10.00–22.00.",
    icon: Clock,
  },
  {
    title: "Dine-in & Take Away",
    desc: "Nikmati di tempat atau pesan dibungkus lewat WhatsApp untuk dibawa pulang.",
    icon: ShoppingBag,
  },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50 selection:bg-amber-500/30">
      {/* Efek Spotlight ala Aceternity UI */}
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#f59e0b" />

      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#beranda" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/15 ring-1 ring-amber-500/30">
              <Coffee className="h-4 w-4 text-amber-400" />
            </span>
            <span className="text-lg font-bold tracking-tight">
              Kopi Senja<span className="text-amber-400">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
            <a href="#beranda" className="transition-colors hover:text-amber-300">
              Beranda
            </a>
            <a href="#tentang" className="transition-colors hover:text-amber-300">
              Tentang
            </a>
            <a href="#menu" className="transition-colors hover:text-amber-300">
              Menu
            </a>
            <a href="#kontak" className="transition-colors hover:text-amber-300">
              Kontak
            </a>
          </nav>

          <Button
            asChild
            size="sm"
            className="cursor-pointer bg-amber-500 font-semibold text-slate-950 hover:bg-amber-400"
          >
            <a href={waLink} target="_blank" rel="noreferrer noopener">
              <MessageCircle className="mr-2 h-4 w-4" /> Pesan Sekarang
            </a>
          </Button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl space-y-24 px-6 py-20">
        {/* Hero */}
        <section
          id="beranda"
          className="mx-auto max-w-2xl scroll-mt-24 space-y-6 text-center"
        >
          <Badge
            variant="outline"
            className="border-amber-500/30 bg-amber-500/10 text-amber-300"
          >
            <Coffee className="mr-1 h-3 w-3" /> UMKM Kopi Lokal Garut
          </Badge>
          <h1 className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-5xl">
            Secangkir Senja, Cerita yang Hangat
          </h1>
          <p className="text-base leading-relaxed text-slate-400 md:text-lg">
            Kopi Senja menyajikan kopi dari biji lokal Priangan dan camilan
            rumahan di jantung Garut. Tempat singgah untuk ngobrol, mengerjakan
            tugas, atau sekadar menikmati sore.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button
              asChild
              className="h-11 cursor-pointer bg-amber-500 px-5 font-semibold text-slate-950 hover:bg-amber-400"
            >
              <a href={waLink} target="_blank" rel="noreferrer noopener">
                <MessageCircle className="mr-2 h-4 w-4" /> Pesan via WhatsApp
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 cursor-pointer border-slate-700 bg-slate-900/50 px-5 text-slate-200 hover:bg-slate-800 hover:text-slate-50"
            >
              <a href="#menu">
                Lihat Menu <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-6 text-left sm:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
              <p className="text-lg font-semibold text-amber-300">100%</p>
              <p className="text-xs text-slate-400">Biji kopi lokal Priangan</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
              <p className="text-lg font-semibold text-amber-300">10.00–22.00</p>
              <p className="text-xs text-slate-400">Buka setiap hari</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
              <p className="flex items-center gap-1 text-lg font-semibold text-amber-300">
                4.9 <Star className="h-4 w-4 fill-amber-300" />
              </p>
              <p className="text-xs text-slate-400">Rating pelanggan</p>
            </div>
          </div>
        </section>

        {/* Tentang */}
        <section id="tentang" className="scroll-mt-24 space-y-6">
          <h2 className="text-2xl font-bold text-slate-100">Tentang Kopi Senja</h2>
          <Card className="border border-slate-800 bg-slate-900/70 py-0 text-slate-100 ring-0">
            <CardContent className="flex flex-col gap-8 p-6 md:flex-row md:items-center">
              <div className="flex flex-col items-center gap-3 md:w-56">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-amber-500/30 bg-gradient-to-br from-amber-500/20 to-slate-800">
                  <Coffee className="h-10 w-10 text-amber-300" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-slate-100">Kopi Senja</p>
                  <p className="text-sm text-slate-400">Coffee Shop &amp; Eatery</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-slate-300">
                  Berawal dari hobi menyeduh kopi di akhir pekan, Kopi Senja
                  tumbuh menjadi kedai kecil yang mengangkat biji kopi robusta
                  dan arabika dari petani Garut. Kami percaya secangkir kopi yang
                  baik lahir dari bahan lokal, racikan sederhana, dan suasana
                  yang membuat siapa pun betah berlama-lama.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs text-slate-500">Lokasi</p>
                      <p className="text-sm text-slate-200">Garut, Jawa Barat</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-4">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs text-slate-500">Jam Buka</p>
                      <p className="text-sm text-slate-200">Setiap hari, 10.00–22.00</p>
                    </div>
                  </div>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-4 transition-colors hover:border-amber-500/40 hover:bg-slate-900"
                  >
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs text-slate-500">WhatsApp</p>
                      <p className="text-sm text-slate-200">082119272366</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-4">
                    <ShoppingBag className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs text-slate-500">Layanan</p>
                      <p className="text-sm text-slate-200">Dine-in &amp; Take away</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Menu */}
        <section id="menu" className="scroll-mt-24 space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-100">Menu Favorit</h2>
              <p className="mt-1 text-sm text-slate-400">
                Harga ramah kantong, bahan segar setiap hari.
              </p>
            </div>
            <span className="hidden text-xs text-slate-400 sm:block">
              Hover kartu untuk melihat efek Motion
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {menu.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <AnimatedCard key={item.name} delay={idx * 0.08}>
                  <Card className="flex h-full flex-col justify-between gap-0 border border-slate-800 bg-slate-900/70 py-0 text-slate-100 ring-0 transition-colors hover:border-amber-500/50">
                    <CardHeader className="pt-5">
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-500/20 bg-amber-500/10">
                          <IconComponent className="h-5 w-5 text-amber-400" />
                        </div>
                        {item.favorite && (
                          <Badge
                            variant="outline"
                            className="border-amber-500/30 bg-amber-500/10 text-xs text-amber-300"
                          >
                            <Star className="mr-1 h-3 w-3 fill-amber-300" /> Favorit
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg text-slate-100">
                        {item.name}
                      </CardTitle>
                      <CardDescription className="text-sm text-slate-400">
                        {item.desc}
                      </CardDescription>
                    </CardHeader>
                    <CardFooter className="flex items-center justify-between border-slate-800 bg-transparent px-5 py-4">
                      <span className="font-semibold text-amber-300">
                        {item.price}
                      </span>
                      <Button
                        asChild
                        variant="ghost"
                        size="sm"
                        className="cursor-pointer text-amber-400 hover:bg-slate-800/60 hover:text-amber-300"
                      >
                        <a href={waLink} target="_blank" rel="noreferrer noopener">
                          Pesan <ArrowRight className="ml-1 h-4 w-4" />
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>

        {/* Keunggulan */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-100">Kenapa Kopi Senja?</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {advantages.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-800 bg-slate-900/50 p-5"
                >
                  <IconComponent className="mb-3 h-6 w-6 text-amber-400" />
                  <p className="font-semibold text-slate-100">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Kontak / CTA */}
        <section id="kontak" className="scroll-mt-24">
          <div className="relative overflow-hidden rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-900 p-8 text-center md:p-12">
            <Coffee className="mx-auto mb-4 h-8 w-8 text-amber-400" />
            <h2 className="text-2xl font-bold text-slate-50 md:text-3xl">
              Mampir atau pesan dari rumah?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 md:text-base">
              Hubungi kami lewat WhatsApp untuk pesan antar, reservasi tempat,
              atau pertanyaan seputar menu. Kami balas secepatnya.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button
                asChild
                className="h-11 cursor-pointer bg-amber-500 px-5 font-semibold text-slate-950 hover:bg-amber-400"
              >
                <a href={waLink} target="_blank" rel="noreferrer noopener">
                  <MessageCircle className="mr-2 h-4 w-4" /> Chat WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 cursor-pointer border-slate-700 bg-slate-950/40 px-5 text-slate-200 hover:bg-slate-800 hover:text-slate-50"
              >
                <a href="#menu">Lihat Menu</a>
              </Button>
            </div>
            <p className="mt-6 text-xs text-slate-500">
              Garut, Jawa Barat · Buka setiap hari 10.00–22.00
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 sm:flex-row">
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-300">
            <Coffee className="h-4 w-4 text-amber-400" /> Kopi Senja
          </p>
          <p className="text-xs text-slate-500">
            © 2026 Kopi Senja · UMKM Kopi Lokal Garut
          </p>
        </div>
      </footer>
    </div>
  );
}

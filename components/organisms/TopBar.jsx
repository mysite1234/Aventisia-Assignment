"use client";
import Image from "next/image";
import Avatar from "../atoms/Avatar";
import Icon from "../atoms/Icon";
import logo from "../../app/assets/images/header_logo.png";

export default function TopBar() {
  return (
    <header
      className="h-14 flex items-center justify-between
      rounded-xl mx-3 mt-2 px-4
bg-gradient-to-r from-brand-secondary to-brand-secondary border border-white/10 shadow-sm"
    >
      {/* LEFT SECTION (Logo + Workspace) */}
      <div className="flex items-center gap-3 min-w-[220px]">
        {/* Logo + App Name */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 flex items-center justify-center">
            <Image
              src={logo}
              alt="logo"
              width={28}
              height={28}
              className="object-contain"
              priority
            />
          </div>
          <span className="text-sm font-semibold text-white tracking-wide">
            Workspace
          </span>
        </div>

        {/* Divider (optional, matches screenshot subtle separation) */}
        <div className="w-px h-4 bg-white/20" />

        {/* Workspace dropdown pill */}
        <button
          className="flex items-center px-3.5 py-1.5
  bg-[#2F2C6D] hover:bg-[#3a3785]
  rounded-full
  text-sm text-white/90
  transition"
        >
          <span className="leading-none">Workspace 1</span>

          {/* Dropdown Icon - Fixed icon name */}
          <Icon name="chevronDown" size={12} className="ml-1 text-white/60" />
        </button>
      </div>
      {/* CENTER SECTION (Search) */}
      <div className="flex-1 flex justify-center px-6">
        <div className="relative w-full max-w-md">
          <Icon
            name="search"
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
          />

          <input
            placeholder="Search..."
            className="w-full h-9
              bg-white/10 border border-white/10
              rounded-lg pl-9 pr-16 text-sm
              text-white/80 placeholder:text-white/40
              focus:outline-none focus:ring-1 focus:ring-white/20"
          />

          <kbd
            className="absolute right-3 top-1/2 -translate-y-1/2 
            text-[10px] font-mono text-white/40 
            border border-white/20 rounded px-1"
          >
            ⌘K
          </kbd>
        </div>
      </div>

      {/* RIGHT SECTION (Actions) */}
      <div className="flex items-center gap-2 min-w-[160px] justify-end">
        {/* Notification - Fixed positioning */}
        <button className="relative p-2 rounded-lg text-white/60 hover:bg-white/10 hover:text-white transition">
          <div className="relative mt-[5px]">
            <Icon name="bell" size={18} />
          </div>
        </button>

        {/* Avatar */}
        <Avatar initials="GK" size="sm" />
      </div>
    </header>
  );
}
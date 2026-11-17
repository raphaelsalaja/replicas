"use client";

import { Avatar } from "@replicas/ui";

const members = [
  { name: "Leah Torres", initials: "LT", src: "https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80" },
  { name: "Karri Saarinen", initials: "KS" },
  { name: "Tuomas Artman", initials: "TA" },
  { name: "Jori Lallo", initials: "JL" },
];

export default function AvatarDemo() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {(["small", "medium", "large"] as const).map((size) => (
          <Avatar.Root key={size} size={size}>
            <Avatar.Image src={members[0].src} alt={members[0].name} />
            <Avatar.Fallback>{members[0].initials}</Avatar.Fallback>
          </Avatar.Root>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {members.map((member) => (
          <Avatar.Root key={member.name} size="large" title={member.name}>
            {member.src ? <Avatar.Image src={member.src} alt={member.name} /> : null}
            <Avatar.Fallback>{member.initials}</Avatar.Fallback>
          </Avatar.Root>
        ))}
      </div>
    </div>
  );
}

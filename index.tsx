import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aurelia Skin | Premium Skincare & Aesthetic Treatments" },
      {
        name: "description",
        content:
          "Aurelia Skin offers medical-grade facials, laser, microneedling and peels led by board-certified specialists. Book your consultation today.",
      },
      { property: "og:title", content: "Aurelia Skin | Premium Skincare & Aesthetic Treatments" },
      {
        property: "og:description",
        content:
          "Medical-grade facials, laser, microneedling and peels led by board-certified specialists. Book your consultation today.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/website/index.html"
      title="Aurelia Skin"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: "none",
      }}
    />
  );
}

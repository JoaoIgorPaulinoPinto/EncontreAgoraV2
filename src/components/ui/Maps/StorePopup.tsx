import Image from "next/image";

// StorePopup.tsx
interface StorePopupProps {
  store: {
    icon: string;
    name: string;
    status: string;
  };
  onClick: () => void;
}

export function StorePopup({ store, onClick }: StorePopupProps) {
  return (
    <button
      onClick={onClick}
      style={{
        cursor: "pointer",
        textAlign: "center",
        fontSize: "10px",
        userSelect: "none",
        border: "none",
        background: "transparent",
      }}
    >
      <Image
        src={store.icon}
        alt={store.name}
        width={25}
        height={25}
        border-radius={4}
        margin-bottom={2}
      />
      <h4 style={{ margin: 0, fontSize: "12px" }}>{store.name}</h4>
      <p style={{ margin: 0, fontSize: "10px", color: "#555" }}>
        {store.status}
      </p>
    </button>
  );
}

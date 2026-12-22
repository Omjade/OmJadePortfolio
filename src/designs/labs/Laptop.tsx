import Screen from "./Screen";

export default function Laptop() {
  return (
    <div className="laptop">
      <Screen />
      <div className="base" aria-hidden="true" />
    </div>
  );
}

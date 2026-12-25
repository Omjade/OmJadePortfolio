import BrandIcon from "@/components/BrandIcon";
import { askTools } from "@/lib/ask-ai";
import AskLinks from "./AskLinks";
import "./ask-ai.css";

// "Ask AI about this page". Posts and stories carry it near the top; every other page carries it in the footer.
export default function AskAi({ footer = false }: { footer?: boolean }) {
  return <AskLinks footer={footer} icons={Object.fromEntries(askTools.map((t) => [t.id, <BrandIcon key={t.id} name={t.id} size={16} />]))} />;
}

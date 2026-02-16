import { Button } from "@/components/ui/button";

export function Win95({ logId }: { logId: string | null }) {
  return (
    <div className="font-sans bg-[#c0c0c0] text-black p-1 border-2 border-t-white border-l-white border-r-black border-b-black">
      <div className="p-4 border-2 border-t-black border-l-black border-r-white border-b-white">
        <div className="bg-[#000080] text-white p-1 flex justify-between items-center">
          <span>Log Entry: {logId}</span>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-black border-b-black text-center text-xs font-bold leading-tight">_</div>
            <div className="w-4 h-4 bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-black border-b-black text-center text-xs font-bold leading-tight">X</div>
          </div>
        </div>
        <div className="my-4 h-48 p-2 bg-white border-2 border-t-black border-l-black border-r-white border-b-white overflow-y-scroll">
          <p>SYSTEM LOG: Data integrity scan complete. User engagement metrics show a 7.3% deviation from expected parameters. Cognitive load appears to be higher than baseline. Recommend monitoring for further anomalies.</p>
          <p>...</p>
          <p>END OF LOG.</p>
        </div>
        <div className="flex justify-end gap-2">
          <Button className="font-sans bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-black border-b-black rounded-none shadow-[1px_1px_0px_#000] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 text-black hover:bg-[#c0c0c0]">OK</Button>
          <Button className="font-sans bg-[#c0c0c0] border-2 border-t-white border-l-white border-r-black border-b-black rounded-none shadow-[1px_1px_0px_#000] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 text-black hover:bg-[#c0c0c0]">Cancel</Button>
        </div>
      </div>
    </div>
  );
}

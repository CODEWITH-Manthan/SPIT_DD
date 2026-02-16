import { Button } from "@/components/ui/button";

export function Skeuomorphic({ logId }: { logId: string | null }) {
  return (
    <div className="p-8 font-sans" style={{ background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAADBJREFUGBljYCAR/v//vwYyDiA2A+I/QPwPqAXiS0D8F6gFxKeA+A9WTTMAP1QKAQBX2A/1fTmjyAAAAABJRU5ErkJggg==)', backgroundRepeat: 'repeat' }}>
      <div className="p-6 bg-white/80 rounded-2xl shadow-2xl border border-gray-300">
        <h2 className="text-2xl font-semibold text-gray-800">System Log</h2>
        <p className="text-sm text-gray-500">Entry: {logId}</p>
        <div className="mt-4 p-3 bg-gray-100 rounded-lg h-40 overflow-y-auto border border-gray-200">
          <p className="text-gray-700">User session recorded. Analysis suggests a high degree of uncertainty in user navigation. Recommend observing for repeated patterns.</p>
        </div>
        <div className="mt-6 flex justify-center">
            <Button style={{
                background: 'linear-gradient(to bottom, #a5b8d0 0%,#7A94B3 100%)',
                boxShadow: '0 1px 1px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)',
                border: '1px solid #5a7492',
                borderRadius: '10px',
                color: 'white',
                textShadow: '0 -1px 0 rgba(0,0,0,0.4)',
            }} className="px-8 py-2 text-lg font-bold hover:bg-none">Close</Button>
        </div>
      </div>
    </div>
  );
}

import { useAppStore } from '../hooks/store';

export default function QuantitySlider() {
  const quantity = useAppStore((s) => s.quantityPerFeed);
  const setQuantity = useAppStore((s) => s.setQuantity);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor="quantity" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          News per source
        </label>
        <span className="text-sm font-bold text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">
          {quantity}
        </span>
      </div>
      <input
        id="quantity"
        type="range"
        min={1}
        max={50}
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-blue-500"
      />
      <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500">
        <span>1</span>
        <span>25</span>
        <span>50</span>
      </div>
    </div>
  );
}

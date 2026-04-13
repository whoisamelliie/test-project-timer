import { Tariff } from "@/types/tariff";
import { formatPrice, getDiscountPercent } from "@/lib/utils";

type TariffCardProps = {
  tariff: Tariff;
  isSelected: boolean;
  isExpired: boolean;
  onSelect: () => void;
};

export default function TariffCard({
  tariff,
  isSelected,
  isExpired,
  onSelect,
}: TariffCardProps) {
  const discount = getDiscountPercent(tariff.full_price, tariff.price);
  const isBest = tariff.is_best;
  const actualPrice = isExpired ? tariff.full_price : tariff.price;
  const shouldShowOldPrice = !isExpired && tariff.full_price > tariff.price;
  const shouldShowDiscount = !isExpired && discount > 0;

  const mobileTextMap: Record<string, string> = {
    Навсегда: "Всегда\nбыть в форме",
    "3 месяца": "Привести тело\nв порядок",
    "1 месяц": "Получить\nпервые результаты",
    "1 неделя": "Чтобы просто\nначать",
  };

  const mobileText = mobileTextMap[tariff.period] ?? tariff.text;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`relative w-full overflow-hidden rounded-[22px] border text-left transition-all duration-300 md:rounded-[28px] ${
        isSelected
          ? "border-[#F6B04E] bg-white/10 shadow-[0_0_0_1px_rgba(246,176,78,0.35)]"
          : "border-white/10 bg-white/5 hover:bg-white/[0.07]"
      } ${
        isBest
          ? "min-h-[92px] px-3 pb-3 pt-4 sm:min-h-[110px] sm:p-4 md:min-h-[200px] md:px-8 md:py-7"
          : "min-h-[86px] px-3 py-3 sm:min-h-[100px] sm:p-4 md:min-h-[300px] md:p-6"
      }`}
    >
      {shouldShowDiscount && (
        <span
          className={`absolute rounded-b-md bg-[#FF5B5B] px-2 py-0.5 text-[10px] font-bold text-white sm:px-2.5 sm:py-1 sm:text-[11px] md:px-3 md:text-sm ${
            isBest
              ? "right-12 top-0 md:left-6 md:right-auto md:top-3 md:-translate-y-1/2"
              : "right-9 top-0 md:left-auto md:right-40 md:top-3 md:-translate-y-1/2"
          }`}
        >
          -{discount}%
        </span>
      )}

      {isBest && (
        <span className="absolute right-3 top-2 text-[10px] font-semibold uppercase text-[#F6B04E] sm:text-[11px] md:right-7 md:top-6 md:text-[15px]">
          хит!
        </span>
      )}

      {isBest ? (
        <>
          <div className="grid min-h-[72px] grid-cols-[1.15fr_0.85fr] items-center gap-3 md:hidden">
            <div className="flex h-full min-w-0 flex-col items-center">
              <h3 className="text-[18px] font-semibold leading-[1.1] text-white">
                {tariff.period}
              </h3>

              <div className="mt-1.5">
                <div className="text-[34px] font-bold leading-none text-[#F6B04E]">
                  {formatPrice(actualPrice)} ₽
                </div>

                {shouldShowOldPrice && (
                  <div className="mt-1  text-[19px] leading-none text-white/35 line-through">
                    {formatPrice(tariff.full_price)} ₽
                  </div>
                )}
              </div>
            </div>

            <div className="flex h-full items-center">
              <p className="whitespace-pre-line text-[14px] leading-[1.25] text-white/75">
                {mobileText}
              </p>
            </div>
          </div>

          <div className="hidden h-full items-center md:flex">
            <div className="grid w-full items-center gap-2 md:grid-cols-[280px_1fr]">
              <div className="mt-4 flex flex-col items-center">
                <h3 className="text-[36px] font-semibold text-white">
                  {tariff.period}
                </h3>

                <div className="mt-3">
                  <div className="text-[50px] font-bold leading-none text-[#F6B04E]">
                    {formatPrice(actualPrice)} ₽
                  </div>

                  {shouldShowOldPrice && (
                    <div className="mt-1 text-[28px] leading-none text-white/35 line-through">
                      {formatPrice(tariff.full_price)} ₽
                    </div>
                  )}
                </div>
              </div>

              <div className="flex h-full items-center text-left">
                <p className="text-[16px] leading-[1.5] text-white/75">
                  {tariff.text}
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid min-h-[70px] grid-cols-[1.15fr_0.85fr] items-center gap-3 md:hidden">
            <div className="flex h-full min-w-0 flex-col items-center">
              <h3 className="text-[18px] font-semibold leading-[1.1] text-white">
                {tariff.period}
              </h3>

              <div className="mt-1.5">
                <div className="text-[34px] font-bold leading-none text-[#F6B04E]">
                  {formatPrice(actualPrice)} ₽
                </div>

                {shouldShowOldPrice && (
                  <div className="mt-1 text-[16px] leading-none text-white/30 line-through">
                    {formatPrice(tariff.full_price)} ₽
                  </div>
                )}
              </div>
            </div>

            <div className="flex h-full items-center">
              <p className="whitespace-pre-line text-[14px] leading-[1.25] text-white/70">
                {mobileText}
              </p>
            </div>
          </div>

          <div className="hidden h-full flex-col justify-between md:flex">
            <div className="mt-7 flex flex-col text-center">
              <h3 className="text-[22px] font-semibold text-white">
                {tariff.period}
              </h3>

              <div className="mt-4">
                <div className="text-[52px] font-bold leading-none text-white">
                  {formatPrice(actualPrice)} ₽
                </div>

                {shouldShowOldPrice && (
                  <div className="mt-1 text-[24px] text-white/30 line-through">
                    {formatPrice(tariff.full_price)} ₽
                  </div>
                )}
              </div>
            </div>

            <p className="text-[16px] text-left leading-6 text-white/70">
              {tariff.text}
            </p>
          </div>
        </>
      )}
    </button>
  );
}

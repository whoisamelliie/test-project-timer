"use client";

type BuySectionProps = {
  isChecked: boolean;
  hasError: boolean;
  onCheckChange: (checked: boolean) => void;
  onBuy: () => void;
};

export default function BuySection({
  isChecked,
  hasError,
  onCheckChange,
  onBuy,
}: BuySectionProps) {
  return (
    <div className="mt-4 sm:mt-5">
      <div className="w-full md:w-[499px] rounded-2xl bg-white/5 px-3 py-3 text-left text-[11px] leading-4 text-white/70 sm:px-4 sm:py-3 sm:text-sm sm:leading-5">
        <span className="mr-2 font-bold text-[#F6B04E]">!</span>
        Следуя плану на 3 месяца и более, люди получают в 2 раза лучший
        результат, чем за 1 месяц
      </div>

      <label
        className={`mt-3 flex w-full cursor-pointer items-start gap-3 rounded-xl border p-2.5 transition-all duration-300 sm:mt-4 sm:p-3 ${
          hasError
            ? "border-red-500 bg-red-500/10"
            : "border-transparent bg-transparent"
        }`}
      >
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(event) => onCheckChange(event.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#F6B04E]"
        />

        <span className="text-[11px] leading-4 text-white/60 sm:text-sm sm:leading-5">
          Я согласен с{" "}
          <span className="underline">офертой рекуррентных платежей</span> и{" "}
          <span className="underline">Политикой конфиденциальности</span>
        </span>
      </label>

      <button
        type="button"
        onClick={onBuy}
        className="buy-button-glow mt-3 w-full md:w-[352px]  rounded-2xl bg-[#F6B04E] px-6 py-3 text-[16px] font-semibold text-black transition hover:scale-[1.01] active:scale-[0.99] sm:mt-4 sm:py-4 sm:text-[18px]"
      >
        Купить
      </button>

      <p className="mt-3 w-full text-[10px] leading-4 text-white/35 sm:mt-4 sm:text-xs sm:leading-4">
        Нажимая кнопку «Купить», Пользователь соглашается на разовое списание
        денежных средств для получения пожизненного доступа к приложению.
        Пользователь соглашается, что данные кредитной/дебетовой карты будут
        сохранены для осуществления покупок дополнительных услуг сервиса в
        случае желания пользователя.
      </p>
    </div>
  );
}

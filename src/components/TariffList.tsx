"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Tariff } from "@/types/tariff";
import TariffCard from "./TariffCard";
import StickyTimer from "./StickyTimer";
import BuySection from "./BuySection";

type TariffWithKey = Tariff & {
  uniqueKey: string;
};

type TariffListProps = {
  tariffs: Tariff[];
};

export default function TariffList({ tariffs }: TariffListProps) {
  const tariffsWithKeys = useMemo<TariffWithKey[]>(() => {
    return tariffs.map((tariff, index) => ({
      ...tariff,
      uniqueKey: `${tariff.id}-${index}`,
    }));
  }, [tariffs]);

  const defaultTariff = useMemo(() => {
    return (
      tariffsWithKeys.find((tariff) => tariff.is_best) ?? tariffsWithKeys[0]
    );
  }, [tariffsWithKeys]);

  const bestTariff = tariffsWithKeys.find((tariff) => tariff.is_best);
  const regularTariffs = tariffsWithKeys
    .filter((tariff) => !tariff.is_best)
    .sort((a, b) => b.price - a.price);

  const [selectedTariffKey, setSelectedTariffKey] = useState(
    defaultTariff?.uniqueKey ?? "",
  );
  const [isExpired, setIsExpired] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [checkboxError, setCheckboxError] = useState(false);

  const handleBuy = () => {
    if (!isChecked) {
      setCheckboxError(true);
      return;
    }

    setCheckboxError(false);

    const selectedTariff = tariffsWithKeys.find(
      (tariff) => tariff.uniqueKey === selectedTariffKey,
    );

    console.log("Покупка тарифа:", selectedTariff);
  };

  const handleCheckChange = (checked: boolean) => {
    setIsChecked(checked);

    if (checked) {
      setCheckboxError(false);
    }
  };

  return (
    <section className="overflow-hidden rounded-[26px] bg-[radial-gradient(circle_at_top,_#1F2A2E_0%,_#14191C_45%,_#101416_100%)] md:rounded-[40px]">
      <StickyTimer onExpire={() => setIsExpired(true)} />

      <div className="px-2 py-4 sm:px-4 sm:py-6 md:px-8 md:py-8 lg:px-12 lg:py-10">
        <h1 className="text-center text-[18px] font-bold leading-[1.05] text-white sm:text-[28px] md:text-[40px] lg:text-[48px]">
          Выбери подходящий <br className="sm:hidden" />
          для себя <span className="text-[#F6B04E]">тариф</span>
        </h1>

        <div className="mt-4 grid gap-3 sm:mt-6 sm:gap-6 lg:mt-8 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)]">
          <div className="relative mx-auto w-full max-w-[92px] sm:max-w-[140px] lg:max-w-[320px]">
            <Image
              src="/man.png"
              alt="Фитнес персонаж"
              width={420}
              height={760}
              className="h-auto w-full object-contain"
              priority
            />
          </div>

          <div className="min-w-0">
            {bestTariff && (
              <TariffCard
                tariff={bestTariff}
                isSelected={bestTariff.uniqueKey === selectedTariffKey}
                isExpired={isExpired}
                onSelect={() => setSelectedTariffKey(bestTariff.uniqueKey)}
              />
            )}

            <div className="mt-2 grid gap-2 sm:mt-4 sm:gap-4 md:grid-cols-3">
              {regularTariffs.map((tariff) => (
                <TariffCard
                  key={tariff.uniqueKey}
                  tariff={tariff}
                  isSelected={tariff.uniqueKey === selectedTariffKey}
                  isExpired={isExpired}
                  onSelect={() => setSelectedTariffKey(tariff.uniqueKey)}
                />
              ))}
            </div>

            <BuySection
              isChecked={isChecked}
              hasError={checkboxError}
              onCheckChange={handleCheckChange}
              onBuy={handleBuy}
            />
          </div>
        </div>

        <div className="mt-5 rounded-[22px] border border-[#3E5248] p-3 sm:mt-8 sm:rounded-[30px] sm:p-5 md:mt-10 md:rounded-[28px] md:p-8">
          <div className="inline-flex rounded-[30px] border border-[#81FE95] px-3 py-1.5 text-[12px] font-medium text-[#81FE95] sm:px-4 sm:py-2 sm:text-base md:px-6 md:py-3 md:text-[28px]">
            гарантия возврата 30 дней
          </div>

          <p className="mt-3 max-w-[900px] text-[12px] font-normal leading-5 text-white/75 sm:mt-4 sm:text-sm sm:leading-7 md:mt-6 md:text-[24px] md:leading-8">
            Мы уверены, что наш план сработает для тебя и ты увидишь видимые
            результаты уже через 4 недели! Мы даже готовы полностью вернуть твои
            деньги в течение 30 дней с момента покупки, если ты не получишь
            видимых результатов.
          </p>
        </div>
      </div>
    </section>
  );
}

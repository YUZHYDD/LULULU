/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month + 1, 0).getDate();
};

export const getDayOfWeekChinese = (day: number) => {
  const days = ['日', '一', '二', '三', '四', '五', '六'];
  return days[day];
};

export const generateLuResult = () => {
  return Math.random() > 0.5 ? '今天鹿' : '今天不鹿';
};

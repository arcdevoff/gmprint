export const SettingService = {
  async getSettings() {
    try {
      const result = await fetch(process.env.NEXT_PUBLIC_API_URL + '/settings', {
        next: { revalidate: 7200 },
      });
      return result.json();
    } catch (error) {
      console.error('error get settings');
    }
  },
};

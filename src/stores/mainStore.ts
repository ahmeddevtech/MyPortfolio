import type { MyInfo, socialMediaAcc } from '@/assets/types/interfaces';
import { defineStore } from 'pinia';
import { reactive } from 'vue';

const year = new Date().getFullYear();

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\/+/, '')}`;

export const useMainStore = defineStore('mainStore', () => {
  const myInfo: MyInfo = reactive({
    firstName: 'Benhamadi',
    lastName: 'Ahmed Abdelkader',
    age: year - 2007,
    profileImg: withBase('/imgs/profileImg.jpg'),
    country: 'Algeria',
    city: 'Tlemcen',
    email: 'ahmed.benhamadi.dev@gmail.com',
    phoneNumber: '+213 563 66 45 62',
    socialMediaAccounts: [
      {
        accountType: 'github',
        url: 'https://github.com/ahmeddevtech',
        icon: withBase('/icons/socialMedia-icons/github.svg'),
      },
      {
        accountType: 'telegram',
        url: 'https://t.me/ahmed_dev0',
        icon: withBase('/icons/socialMedia-icons/telegram.svg'),
      },
      {
        accountType: 'linkdin',
        url: 'https://www.linkedin.com/in/benhamadi-ahmed-abdelkader-24555b3a9/',
        icon: withBase('/icons/socialMedia-icons/linkdin.svg'),
      },
    ],
    work: 'student',
    generalDomain: 'Computer Science',
    subDomains: ['Front-end Designer', 'Arduino controlling'],
  });

  function createDescription(): string {
    const domains = myInfo.subDomains.join(' & ');
    return `Im ${myInfo.age} years old, ${myInfo.generalDomain} ${myInfo.work} in ${myInfo.city}, ${myInfo.country} — focused on ${domains}.`;
  }

  function getSocialMediaAccByType(type: string): socialMediaAcc | undefined {
    return myInfo.socialMediaAccounts.find(
      (item) => item.accountType.toLowerCase() === type.toLowerCase(),
    );
  }

  return {
    myInfo,
    createDescription,
    getSocialMediaAccByType,
  };
});

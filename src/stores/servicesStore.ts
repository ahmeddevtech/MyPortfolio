import type { service, skill } from '@/assets/types/interfaces';
import { defineStore } from 'pinia';
import { reactive } from 'vue';

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\/+/, '')}`;

export const useServicesStore = defineStore('servicesStore', () => {
  const services: Array<service> = reactive([
    {
      serviceName: 'Web Designing',
      icon: withBase('/icons/services-icons/web-designing.svg'),
      description:
        'Creating modern, responsive, and user-friendly websites with clean layouts and attractive designs.',
      isAvailable: true,
    },
    {
      serviceName: 'Arduino Controlling',
      icon: withBase('/icons/services-icons/arduino-controlling.svg'),
      description:
        'Developing Arduino-based projects by programming microcontrollers and controlling electronic components and sensors.',
      isAvailable: true,
    },
    {
      serviceName: 'Python Programming',
      icon: withBase('/icons/services-icons/python-programming.svg'),
      description:
        'Building Python applications and scripts to automate tasks, solve problems, and bring ideas to life.',
      isAvailable: true,
    },
    {
      serviceName: 'Database Building',
      icon: withBase('/icons/services-icons/bdd.svg'),
      description:
        'Designing and organizing databases to store, manage, and retrieve data efficiently and reliably.',
      isAvailable: false,
    },
  ]);

  const skills: Array<skill> = reactive([
    { skillName: 'HTML', icon: withBase('/icons/skills-icons/html5.svg') },
    { skillName: 'CSS', icon: withBase('/icons/skills-icons/css3.svg') },
    {
      skillName: 'JavaScript',
      icon: withBase('/icons/skills-icons/javascript.svg'),
    },
    {
      skillName: 'TypeScript',
      icon: withBase('/icons/skills-icons/typescript.svg'),
    },
    { skillName: 'Vue.JS', icon: withBase('/icons/skills-icons/vuejs.svg') },
    {
      skillName: 'TailwindCSS',
      icon: withBase('/icons/skills-icons/tailwindcss.svg'),
    },
    { skillName: 'C programming', icon: withBase('/icons/skills-icons/c.svg') },
    { skillName: 'Sketch', icon: withBase('/icons/skills-icons/sketch.svg') },
    { skillName: 'Python', icon: withBase('/icons/skills-icons/python.svg') },
    { skillName: 'Java', icon: withBase('/icons/skills-icons/java.svg') },
    { skillName: 'Git', icon: withBase('/icons/skills-icons/git.svg') },
  ]);

  function getServiceByName(name: string): service | undefined {
    return services.find(
      (item) => item.serviceName.toLowerCase() === name.toLowerCase(),
    );
  }

  function getSkillByName(name: string): skill | undefined {
    return skills.find(
      (item) => item.skillName.toLowerCase() === name.toLowerCase(),
    );
  }

  return { services, skills, getServiceByName, getSkillByName };
});

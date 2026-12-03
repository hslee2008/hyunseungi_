<script setup lang="ts">
type Event = {
  title: string;
  date: string;
  location: string;
  url?: string;
  description?: string;
  tags?: string[];
  category:
    | "대회 수상"
    | "사회공헌"
    | "장학금"
    | "특허"
    | "자격증"
    | "영상 인터뷰"
    | "국내 언론"
    | "해외 언론"
    | "잡지 게재"
    | "도서 추천사";
};

const { data: page } = await useAsyncData("contest", () => {
  return queryCollection("contest").first();
});

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Page not found",
    fatal: true,
  });
}

const title = page.value?.seo?.title || page.value?.title;
const description = page.value?.seo?.description || page.value?.description;

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
});

defineOgImage("Portfolio", { title, description });

const { global } = useAppConfig();

const categories: Event["category"][] = [
  "대회 수상",
  "사회공헌",
  "장학금",
  "특허",
  "자격증",
  "국내 언론",
  "영상 인터뷰",
  "해외 언론",
  "잡지 게재",
  "도서 추천사",
];

const groupedEvents = computed((): Record<Event["category"], Event[]> => {
  const events = (page.value?.events || []) as Event[];

  const grouped = Object.fromEntries(
    categories.map((category) => [category, []]),
  ) as Record<Event["category"], Event[]>;

  for (const event of events) {
    if (grouped[event.category]) {
      grouped[event.category].push(event);
    }
  }

  return grouped;
});

function formatDate(dateString: string): string {
  if (/^\d{4}$/.test(dateString)) {
    return `${dateString}년`;
  }

  return new Date(
    `${dateString.length === 7 ? `${dateString}-01` : dateString}T12:00:00`,
  ).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    ...(dateString.length > 7 ? { day: "numeric" } : {}),
  });
}
</script>

<template>
  <UPage v-if="page">
    <UPageHero
      :title="page.title"
      :description="page.description"
      :ui="{
        title: 'mx-0! text-left',
        description: 'mx-0! text-left',
        links: 'justify-start',
      }"
    >
      <template #links>
        <UButton
          v-if="page.links"
          :to="`mailto:${global.email}`"
          v-bind="page.links[0]"
        />
      </template>
    </UPageHero>

    <UPageSection
      :ui="{
        container: 'pt-0!',
      }"
    >
      <div
        v-for="(eventsInCategory, category) in groupedEvents"
        :key="category"
        class="grid grid-cols-1 lg:grid-cols-3 lg:gap-8 mb-16 last:mb-0"
      >
        <div class="lg:col-span-1 mb-4 lg:mb-0">
          <h2
            class="lg:sticky lg:top-16 text-xl font-semibold tracking-tight text-highlighted"
          >
            {{ category }}
          </h2>
        </div>

        <div class="lg:col-span-2 space-y-8">
          <div
            v-for="(event, index) in eventsInCategory"
            :key="`${category}-${index}`"
            class="group relative pl-6 border-l border-default"
          >
            <NuxtLink
              v-if="event.url"
              :to="event.url"
              target="_blank"
              class="absolute inset-0 z-0"
            />

            <div class="mb-1 text-sm font-medium text-muted">
              <span>{{ event.location }}</span>
              <span v-if="event.location && event.date" class="mx-1">·</span>
              <span v-if="event.date">
                {{ formatDate(event.date) }}
              </span>
            </div>

            <h3
              class="text-lg font-semibold text-highlighted group-hover:text-primary transition-colors"
            >
              {{ event.title }}
            </h3>

            <p v-if="event.description" class="mt-1 text-sm text-muted">
              {{ event.description }}
            </p>

            <!-- Tags -->
            <div v-if="event.tags?.length" class="flex flex-wrap gap-1.5 mt-3">
              <UBadge
                v-for="tag in event.tags"
                :key="tag"
                :label="tag"
                color="neutral"
                variant="subtle"
                size="sm"
              />
            </div>
          </div>
        </div>
      </div>
    </UPageSection>
  </UPage>
</template>

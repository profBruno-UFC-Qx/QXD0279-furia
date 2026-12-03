<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import Header from "@/components/Header/Header.vue";
import Filters from "@/components/Filters/Filters.vue";
import TeacherCard from "@/components/Cards/TeacherCard.vue";
import Ornament from "@/components/Ornament/Ornament.vue";
import { TeacherService } from "@/api/TeacherService";
import { type TeacherResponse } from "@/api/TeacherService";

const professores = ref<Array<TeacherResponse>>([]);
const currentPage = ref(1);
const pageSize = ref(3);
const totalPages = ref(1);

const professoresLogin = ref(false);
const professoresErro = ref<null | string>(null);
const filtersSearch = ref<{ search: string; discipline: string }>({
  search: "",
  discipline: "",
});

async function fetchProfessores() {
  professoresLogin.value = true;

  try {
    const response = await TeacherService.getAll(
      pageSize.value,
      currentPage.value,
      filtersSearch.value,
    );

    totalPages.value = response.meta.totalPages;
    professores.value = response.data;
    professoresErro.value = null;
  } catch {
    professoresErro.value = "Não foi possível obter os professores";
  } finally {
    professoresLogin.value = false;
  }
}

onMounted(() => {
  fetchProfessores();
});

watch(currentPage, () => {
  fetchProfessores();
});
</script>
<template>
  <div class="content container">
    <Header
      title="Encontrar um professor"
      description="Descubra e avalie professores de diversas áreas. Filtre por avaliações, disciplinas
e outros critérios para encontrar o perfil acadêmico ideal para você."
    />

    <Filters
      v-model="filtersSearch"
      :inputs="{
        text: true,
        discipline: true,
        course: false,
        teacher: false,
      }"
      @submitFilter="fetchProfessores"
    />

    <div class="teacherTable">
      <Ornament :text="'Professores buscados:'">
        <template #content>
          <div class="headerTable"></div>
          <div class="contentTable">
            <div v-if="professoresLogin" class="text-center pa-4 full-center">
              <v-progress-circular :size="64" :width="6" indeterminate />
            </div>

            <v-alert v-else-if="professoresErro" type="error">
              {{ professoresErro }}
            </v-alert>

            <div class="noneResult" v-else-if="professores.length == 0">
              <p>Nenhum professor encontrado</p>
            </div>

            <div v-else class="table">
              <TeacherCard
                v-for="prof in professores"
                :key="prof.teacher_id"
                :id="prof.teacher_id"
                :name="prof.user.name"
                :grade="prof.avaliacoes"
                :disciplines="
                  prof.disciplines.map((diciplina) => {
                    return diciplina.name;
                  })
                "
              />
            </div>
            <div class="d-flex justify-center mt-4">
              <v-pagination
                v-model="currentPage"
                :length="totalPages"
                :disabled="professoresLogin"
                :total-visible="5"
                rounded="circle"
              />
            </div>
          </div>
        </template>
      </Ornament>
    </div>
  </div>
</template>

<style lang="css" scoped>
.full-center {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}

.noneResult {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-grow: 1;
}

.noneResult p {
  font-size: 1.5rem;
  font-weight: 500;
}

.contentTable {
  min-height: 220px;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.table {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.teacherTable {
  margin-top: 50px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.headerTable {
  padding-left: 20px;
  padding-bottom: 20px;
}

.headerTable p {
  background-color: #f0f2fe;
  font-size: 1rem;
  color: #4a4a70;
  font-weight: bold;
  white-space: nowrap;
}
</style>

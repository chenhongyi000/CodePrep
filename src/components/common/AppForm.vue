<script setup lang="ts">
import type { FormConfig } from '@/types'

const props = defineProps<{
  config: FormConfig
  modelValue: Record<string, any>
}>()

const emit = defineEmits<{
  'update:modelValue': [value: Record<string, any>]
}>()

const formRef = ref()

function validate(): Promise<boolean> {
  return new Promise((resolve) => {
    formRef.value?.validate((valid: boolean) => resolve(valid))
  })
}

function resetFields() {
  formRef.value?.resetFields()
}

defineExpose({ validate, resetFields })
</script>

<script lang="ts">
import { ref } from 'vue'
export default { name: 'AppForm' }
</script>

<template>
  <div class="app-form">
    <el-form
      ref="formRef"
      :model="modelValue"
      :label-width="config.labelWidth || '100px'"
    >
      <el-row :gutter="16">
        <el-col
          v-for="field in config.fields"
          :key="field.prop"
          :span="field.span || Math.floor(24 / (config.cols || 3))"
        >
          <el-form-item
            :label="field.label"
            :prop="field.prop"
            :rules="field.rules"
          >
            <el-input
              v-if="field.type === 'input'"
              v-model="modelValue[field.prop]"
              :placeholder="field.placeholder || `请输入${field.label}`"
              :disabled="field.disabled"
              clearable
            />
            <el-select
              v-else-if="field.type === 'select'"
              v-model="modelValue[field.prop]"
              :placeholder="field.placeholder || `请选择${field.label}`"
              :disabled="field.disabled"
              clearable
              style="width: 100%"
            >
              <el-option
                v-for="opt in field.options"
                :key="opt.value"
                :label="opt.label"
                :value="opt.value"
              />
            </el-select>
            <el-date-picker
              v-else-if="field.type === 'date'"
              v-model="modelValue[field.prop]"
              type="date"
              :placeholder="field.placeholder || `请选择${field.label}`"
              :disabled="field.disabled"
              style="width: 100%"
            />
            <el-input
              v-else-if="field.type === 'textarea'"
              v-model="modelValue[field.prop]"
              type="textarea"
              :rows="3"
              :placeholder="field.placeholder"
              :disabled="field.disabled"
            />
            <el-input-number
              v-else-if="field.type === 'number'"
              v-model="modelValue[field.prop]"
              :disabled="field.disabled"
              style="width: 100%"
            />
            <el-switch
              v-else-if="field.type === 'switch'"
              v-model="modelValue[field.prop]"
              :disabled="field.disabled"
            />
            <el-radio-group
              v-else-if="field.type === 'radio'"
              v-model="modelValue[field.prop]"
              :disabled="field.disabled"
            >
              <el-radio
                v-for="opt in field.options"
                :key="opt.value"
                :value="opt.value"
              >
                {{ opt.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.app-form {
  :deep(.el-form-item) {
    margin-bottom: 16px;
  }
}
</style>
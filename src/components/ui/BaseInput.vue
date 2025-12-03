<script setup>
    import { readonly } from 'vue';
    defineProps ({
        type: {type: String, required: true},
        label: {type: String, required: true},
        identity: {type: String, required: true},
        placeholder: {type: String, required: false},
        readonly: {type: String, required: true, default: "0"},
        isImage: {type: Boolean, required: false, default: false},
        modelValue: {type: [String, Number]}
    })
</script>

<template>
    <div>
        <label :for="identity" class="fw-semibold">
            {{ label }} <span style="color: #cb3a31;">*</span>
        </label>
        <input :class="['d-none: isImage', 'form-control']" :type="type"  :id="identity" :placeholder="placeholder" :value="modelValue" :readonly="readonly === '1'" @input="$emit('update:modelValue', $event.target.value)" @keyup="$emit('keyInput', $event.target.vak

        )">
    </div>
</template>
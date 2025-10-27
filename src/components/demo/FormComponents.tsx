import { useStore } from '@tanstack/react-form'
import { Button, Input, TextArea, Label, View, Select, XStack } from 'tamagui'

import { useFieldContext, useFormContext } from '../../hooks/demo/form-context'

export function SubscribeButton({ label }: { label: string }) {
  const form = useFormContext()
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button
          type="submit"
          disabled={isSubmitting}
          // className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors disabled:opacity-50"
        >
          {label}
        </Button>
      )}
    </form.Subscribe>
  )
}

function ErrorMessages({
  errors,
}: {
  errors: Array<string | { message: string }>
}) {
  return (
    <>
      {errors.map((error) => (
        <View
          key={typeof error === 'string' ? error : error.message}
          className="text-red-500 mt-1 font-bold"
        >
          {typeof error === 'string' ? error : error.message}
        </View>
      ))}
    </>
  )
}

export function TextField({
  label,
  placeholder,
}: {
  label: string
  placeholder?: string
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <XStack alignItems="center" gap="$4">
      <Label htmlFor={label} c="red">{label}</Label>
        
        <Input
          id={label}
          value={field.state.value}
          placeholder={placeholder}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          // className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </XStack>
  )
}

export function TextAreaField({
  label,
  rows = 3,
}: {
  label: string
  rows?: number
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <View>
      <Label htmlFor={label}>
        {label}</Label>
        <TextArea
          color={"red"}
          borderWidth={3}
          value={field.state.value}
          onBlur={field.handleBlur}
          rows={rows}
          onChange={(e) => field.handleChange(e.target.value)}
          // className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

      
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </View>
  )
}

export function SelectField({
  label,
  values,
}: {
  label: string
  values: Array<{ label: string; value: string }>
  placeholder?: string
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <View gap="$2">
      <Label htmlFor={label} className="block font-bold mb-1 text-xl">
        {label}
      </Label>
      <Select
        name={field.name}
        value={field.state.value}
        onOpenChange={field.handleBlur}
        onValueChange={(val) => field.handleChange(val)}
        // className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        {values.map((value,i) => (
          <Select.Item index={i} key={value.value} value={value.value}>
            <Select.ItemText>{value.label}</Select.ItemText>
          </Select.Item>
        ))}
      </Select>
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </View>
  )
}

import { EntryChecklist } from "../../domain/entities/customer/EntryChecklist"
import { describe, expect, it } from 'bun:test'

describe('entry checklist', () => {
  it('shoud test entry checklist entity', () => {
    const entryChecklist = new EntryChecklist(
      '',
      '',
      '',
      '',
      new Date('2026-12-10T10:40'),
      'celular dentro do veiculo'
    );
    expect(entryChecklist.getCheckinDate().getTime()).toBe(new Date('2026-12-10T10:40').getTime());
  })
})


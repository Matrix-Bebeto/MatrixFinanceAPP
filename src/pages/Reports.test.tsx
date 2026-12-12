// @vitest-environment jsdom
import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { Reports } from "./Reports"

const { from, readPage } = vi.hoisted(() => ({
  from: vi.fn(),
  readPage: vi.fn(),
}))

vi.mock("@/src/lib/supabase", () => ({ supabase: { from } }))
vi.mock("recharts", () => {
  const Stub = () => null
  return {
    BarChart: Stub, Bar: Stub, XAxis: Stub, YAxis: Stub,
    CartesianGrid: Stub, Tooltip: Stub, ResponsiveContainer: Stub,
    PieChart: Stub, Pie: Stub, Cell: Stub, Legend: Stub,
  }
})

const rows = Array.from({ length: 501 }, (_, i) => ({
  id: 501 - i,
  created_at: "2026-01-15T12:00:00Z",
  transaction_date: "2026-01-15",
  estabelecimento: "Lançamento fictício",
  valor: i === 500 ? 50 : 1,
  tipo: "receita",
  categorias: { nome: "Teste" },
}))

describe("carregamento dos relatórios", () => {
  let element: HTMLDivElement
  let root: Root

  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
    element = document.createElement("div")
    document.body.append(element)
    root = createRoot(element)
    const builder = {
      select: vi.fn().mockReturnThis(),
      gte: vi.fn().mockReturnThis(),
      lte: vi.fn().mockReturnThis(),
      order: vi.fn().mockReturnThis(),
      range: (start: number, end: number) => ({ abortSignal: (signal: AbortSignal) => readPage(start, end, signal) }),
    }
    from.mockReturnValue(builder)
  })

  afterEach(() => {
    act(() => root.unmount())
    element.remove()
    vi.resetAllMocks()
    vi.unstubAllGlobals()
  })

  it("inclui no total os lançamentos da segunda página", async () => {
    readPage.mockImplementation(async (start: number, end: number) => ({
      data: rows.slice(start, end + 1),
      error: null,
    }))
    await act(async () => root.render(<Reports />))
    expect(from).toHaveBeenCalledWith("transacoes")
    expect(readPage.mock.calls.map(([start, end]) => [start, end])).toEqual([[0, 499], [500, 999]])
    expect(element.textContent).toContain("550,00")
  })

  it("não exibe um total parcial quando a segunda página falha", async () => {
    readPage.mockImplementation(async (start: number) => start === 0
      ? { data: rows.slice(0, 500), error: null }
      : { data: null, error: new Error("Falha simulada") })
    await act(async () => root.render(<Reports />))
    expect(element.textContent).toContain("Não foi possível carregar todos os lançamentos")
    expect(element.textContent).not.toContain("500,00")
  })
})

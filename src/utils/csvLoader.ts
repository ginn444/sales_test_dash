export interface CustomerData {
  CustomerId: number;
  CustomerName: string;
  City: string;
  CountryName: string;
  Region: string;
  TotalQuantity: number;
  DistinctOrders: number;
}

export interface GeoData {
  CountryName: string;
  Region: string;
  TotalQuantity: number;
  DistinctOrders: number;
}

export interface TimeSeriesData {
  OrderDate: string;
  TotalQuantity: number;
  DistinctOrders: number;
}

export interface ProductData {
  ProductId: number;
  ProductName: string;
  ManufacturedCountry: string;
  TotalQuantity: number;
  DistinctOrders: number;
}

function parseCSV<T>(csvText: string, parser: (row: string[]) => T): T[] {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',');

  return lines.slice(1).map(line => {
    const values: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim());

    return parser(values);
  });
}

export async function loadCustomerData(): Promise<CustomerData[]> {
  const response = await fetch('/data/gold/sales_by_customer.csv');
  const text = await response.text();

  return parseCSV(text, (values) => ({
    CustomerId: parseInt(values[0]),
    CustomerName: values[1],
    City: values[2],
    CountryName: values[3],
    Region: values[4],
    TotalQuantity: parseInt(values[5]),
    DistinctOrders: parseInt(values[6])
  }));
}

export async function loadGeoData(): Promise<GeoData[]> {
  const response = await fetch('/data/gold/sales_by_geo.csv');
  const text = await response.text();

  return parseCSV(text, (values) => ({
    CountryName: values[0].replace(/^"|"$/g, ''),
    Region: values[1],
    TotalQuantity: parseInt(values[2]),
    DistinctOrders: parseInt(values[3])
  }));
}

export async function loadTimeSeriesData(): Promise<TimeSeriesData[]> {
  const response = await fetch('/data/gold/sales_over_time.csv');
  const text = await response.text();

  return parseCSV(text, (values) => ({
    OrderDate: values[0],
    TotalQuantity: parseInt(values[1]),
    DistinctOrders: parseInt(values[2])
  }));
}

export async function loadProductData(): Promise<ProductData[]> {
  const response = await fetch('/data/gold/sales_by_product.csv');
  const text = await response.text();

  return parseCSV(text, (values) => ({
    ProductId: parseInt(values[0]),
    ProductName: values[1],
    ManufacturedCountry: values[2],
    TotalQuantity: parseInt(values[3]),
    DistinctOrders: parseInt(values[4])
  }));
}

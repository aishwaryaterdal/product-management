$baseUrl = "http://localhost:3000/api"

Write-Host "1. Testing Get Products..."
try {
    $products = Invoke-RestMethod -Uri "$baseUrl/products" -Method Get
    if ($products.Count -gt 0) {
        Write-Host "SUCCESS: Retrieved $($products.Count) products." -ForegroundColor Green
    } else {
        Write-Host "FAILURE: No products found." -ForegroundColor Red
    }
} catch {
    Write-Host "FAILURE: Get Products failed. $_" -ForegroundColor Red
}

Write-Host "`n2. Testing Login..."
try {
    $body = @{
        email = "admin@example.com"
        password = "12356"
    } | ConvertTo-Json

    $loginResponse = Invoke-RestMethod -Uri "$baseUrl/users/login" -Method Post -Body $body -ContentType "application/json"
    
    if ($loginResponse.token) {
        Write-Host "SUCCESS: Login successful. Token received." -ForegroundColor Green
        $token = $loginResponse.token
        $headers = @{ Authorization = "Bearer $token" }
    } else {
        Write-Host "FAILURE: Login failed. No token." -ForegroundColor Red
        exit
    }
} catch {
    Write-Host "FAILURE: Login request failed. $_" -ForegroundColor Red
    exit
}

Write-Host "`n3. Testing Create Order..."
try {
    $orderBody = @{
        orderItems = @(
            @{
                name = "Test Product"
                qty = 1
                image = "/images/test.jpg"
                price = 100
                product = $products[0]._id
            }
        )
        shippingAddress = @{
            address = "123 Test St"
            city = "Test City"
            postalCode = "12345"
            country = "Test Country"
        }
        paymentMethod = "PayPal"
        itemsPrice = 100
        taxPrice = 10
        shippingPrice = 0
        totalPrice = 110
    } | ConvertTo-Json -Depth 10

    $orderResponse = Invoke-RestMethod -Uri "$baseUrl/orders" -Method Post -Headers $headers -Body $orderBody -ContentType "application/json"

    if ($orderResponse._id) {
        Write-Host "SUCCESS: Order created. ID: $($orderResponse._id)" -ForegroundColor Green
    } else {
        Write-Host "FAILURE: Order creation failed." -ForegroundColor Red
    }
} catch {
    Write-Host "FAILURE: Create Order request failed. $_" -ForegroundColor Red
    # Write-Host $_.Exception.Response.GetResponseStream() 
}

Write-Host "`nVerification Complete."
